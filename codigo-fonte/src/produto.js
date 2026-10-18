document.addEventListener("DOMContentLoaded", function () {
    const CHAVE_CARRINHO = "ondeTemCarrinho";

    // Botão voltar
    const botaoVoltar = document.getElementById("botao-voltar");
    if (botaoVoltar) {
        botaoVoltar.addEventListener("click", function (evento) {
            const veioDoSite = document.referrer &&
                new URL(document.referrer).origin === window.location.origin;

            if (veioDoSite && window.history.length > 1) {
                evento.preventDefault();
                window.history.back();
            }
        });
    }

    // Obtém o ID do produto pela URL
    const parametros = new URLSearchParams(window.location.search);
    const idProduto = parametros.get("id");

    let produto = null;

    // Tenta localizar o produto pelo sistema de dados
    if (window.OndeTem && typeof window.OndeTem.produtoPorId === "function") {
        produto = window.OndeTem.produtoPorId(idProduto);
    }

    // Tenta localizar o produto no catálogo produtos.js
    if (!produto && Array.isArray(window.produtos)) {
        produto = window.produtos.find(function (item) {
            return String(item.id) === String(idProduto);
        });
    }

    // Tenta localizar o produto em uma variável global chamada produtos
    if (!produto && typeof produtos !== "undefined" && Array.isArray(produtos)) {
        produto = produtos.find(function (item) {
            return String(item.id) === String(idProduto);
        });
    }

    // Pega loja e frete do produtos.js quando faltar
    if (produto && typeof produtos !== "undefined" && Array.isArray(produtos)) {
        const doCatalogo = produtos.find(function (item) {
            return String(item.id) === String(produto.id);
        });

        if (doCatalogo) {
            produto = { ...doCatalogo, ...produto };
        }
    }

    // Elementos da página
    const categoriaElemento = document.getElementById("categoria-produto");
    const migalhaElemento = document.getElementById("nome-migalha");
    const tituloElemento = document.querySelector(".produto-titulo");
    const estrelasElemento = document.getElementById("estrelas");
    const notaElemento = document.getElementById("nota-avaliacao");
    const avaliacoesElemento = document.getElementById("total-avaliacoes");
    const precoAntigoElemento = document.getElementById("preco-antigo");
    const precoAtualElemento = document.getElementById("preco-atual");
    const descricaoElemento = document.getElementById("descricao-produto");
    const imagemElemento = document.getElementById("imagem-produto");
    const informacoesElemento = document.getElementById("lista-informacoes");

    // Se não encontrar o produto
    if (!produto) {
        console.error("Produto não encontrado. ID:", idProduto);

        if (tituloElemento) {
            tituloElemento.textContent = "Produto não encontrado";
        }

        if (descricaoElemento) {
            descricaoElemento.textContent =
                "Não foi possível encontrar este produto. Volte à página de produtos e tente novamente.";
        }

        return;
    }

    // Compatibilidade entre os nomes das propriedades
    const nome = produto.name || produto.nome || "Produto";
    const categoria = produto.category || produto.categoria || "Produtos";
    const descricao = produto.description || produto.descricao || "";
    const imagem = produto.image || produto.imagem || produto.img || "";
    const preco = Number(
        produto.price ?? produto.preco ?? produto.valor ?? 0
    );

    const nota = Number(produto.rating ?? produto.nota ?? 0);
    const totalAvaliacoes = Number(
        produto.reviews ?? produto.avaliacoes ?? 0
    );

    // Formata o preço
    function formatarPreco(valor) {
        return Number(valor).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // Preenche as informações do produto
    if (categoriaElemento) {
        categoriaElemento.textContent = categoria;
        categoriaElemento.href =
            `Pag%20Itens.html?categoria=${encodeURIComponent(categoria)}`;
    }

    if (migalhaElemento) {
        migalhaElemento.textContent = nome;
    }

    if (tituloElemento) {
        tituloElemento.textContent = nome;
    }

    if (estrelasElemento) {
        estrelasElemento.textContent =
            "★".repeat(Math.max(0, Math.min(5, Math.round(nota)))) +
            "☆".repeat(5 - Math.max(0, Math.min(5, Math.round(nota))));
    }

    if (notaElemento) {
        notaElemento.textContent = nota.toFixed(1);
    }

    if (avaliacoesElemento) {
        avaliacoesElemento.textContent =
            `(${totalAvaliacoes} avaliações)`;
    }

    if (precoAtualElemento) {
        precoAtualElemento.textContent = formatarPreco(preco);
    }

    if (precoAntigoElemento) {
        const precoAntigo = Number(
            produto.oldPrice ?? produto.precoAntigo ?? 0
        );

        if (precoAntigo > preco) {
            precoAntigoElemento.textContent = formatarPreco(precoAntigo);
            precoAntigoElemento.style.display = "";
        } else {
            precoAntigoElemento.style.display = "none";
        }
    }

    if (descricaoElemento) {
        descricaoElemento.textContent =
            descricao || "Confira as informações deste produto.";
    }

    if (imagemElemento && imagem) {
        imagemElemento.src = imagem;
        imagemElemento.alt = nome;

        imagemElemento.onerror = function () {
            console.error("Não foi possível carregar a imagem:", imagem);
        };
    }

    if (informacoesElemento) {
        informacoesElemento.innerHTML = "";

        const informacoes = [
            ["Categoria", categoria],
            ["Loja", produto.store || produto.loja || "Não informada"],
            [
                "Frete",
                produto.freeShipping || produto.freteGratis
                    ? "Grátis"
                    : "Consulte as condições"
            ]
        ];

        informacoes.forEach(function ([rotulo, valor]) {
            const item = document.createElement("li");
            item.textContent = `${rotulo}: ${valor}`;
            informacoesElemento.appendChild(item);
        });
    }

    // Abas do produto
    const loja = produto.store || produto.loja || "Não informada";
    const precoAntigo = Number(produto.oldPrice ?? produto.precoAntigo ?? 0);
    const freteGratis = Boolean(produto.freeShipping || produto.freteGratis);

    const textoAbaProduto = document.getElementById("texto-aba-produto");
    if (textoAbaProduto) {
        textoAbaProduto.textContent = descricao ||
            `${nome}, da categoria ${categoria}, vendido por ${loja}. ` +
            "Confira as condições e a disponibilidade na loja.";
    }

    const listaDetalhes = document.getElementById("lista-detalhes");
    if (listaDetalhes) {
        const detalhes = Array.isArray(produto.details) && produto.details.length
            ? produto.details
            : [
                `Produto da categoria ${categoria}.`,
                `Vendido e entregue por ${loja}.`,
                freteGratis ? "Frete grátis para todo o Brasil." : "Frete calculado de acordo com o endereço.",
                `Nota ${nota.toFixed(1)} com base em ${totalAvaliacoes} avaliações.`
            ];

        detalhes.forEach(function (texto) {
            const item = document.createElement("li");
            item.textContent = texto;
            listaDetalhes.appendChild(item);
        });
    }

    const tabelaCaracteristicas = document.getElementById("tabela-caracteristicas");
    if (tabelaCaracteristicas) {
        const caracteristicas = [
            ["Categoria", categoria],
            ["Loja", loja],
            ["Preço", formatarPreco(preco)],
            ["Frete", freteGratis ? "Grátis" : "Consulte as condições"],
            ["Avaliação", `${nota.toFixed(1)} de 5 (${totalAvaliacoes} avaliações)`]
        ];

        if (precoAntigo > preco) {
            const desconto = Math.round((1 - preco / precoAntigo) * 100);
            caracteristicas.splice(3, 0,
                ["Preço anterior", formatarPreco(precoAntigo)],
                ["Desconto", `${desconto}%`]
            );
        }

        caracteristicas.forEach(function ([rotulo, valor]) {
            const linha = document.createElement("tr");
            const titulo = document.createElement("th");
            const dado = document.createElement("td");
            titulo.textContent = rotulo;
            dado.textContent = valor;
            linha.append(titulo, dado);
            tabelaCaracteristicas.appendChild(linha);
        });
    }

    // abre o painel da aba clicada e fecha os outros
    const abas = document.querySelectorAll(".aba-produto");
    abas.forEach(function (aba) {
        aba.addEventListener("click", function () {
            const abrir = aba.getAttribute("aria-expanded") !== "true";

            abas.forEach(function (outra) {
                outra.setAttribute("aria-expanded", "false");
                outra.classList.remove("ativa");
                document.getElementById(outra.getAttribute("aria-controls")).hidden = true;
            });

            if (abrir) {
                const painel = document.getElementById(aba.getAttribute("aria-controls"));
                aba.setAttribute("aria-expanded", "true");
                aba.classList.add("ativa");
                painel.hidden = false;
                painel.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
        });
    });

    // Recupera os itens salvos no carrinho
    function obterCarrinho() {
        try {
            const carrinho = JSON.parse(
                localStorage.getItem(CHAVE_CARRINHO) || "[]"
            );

            return Array.isArray(carrinho) ? carrinho : [];
        } catch (erro) {
            console.error("Erro ao ler o carrinho:", erro);
            return [];
        }
    }

    // Adiciona o produto ao carrinho
    function adicionarAoCarrinho(irParaCarrinho) {
        const campoQuantidade = document.getElementById("quantidade");
        let quantidade = Number(campoQuantidade?.value || 1);

        quantidade = Math.max(1, Math.min(10, quantidade));

        const carrinho = obterCarrinho();

        const itemExistente = carrinho.find(function (item) {
            return String(item.id) === String(produto.id);
        });

        if (itemExistente) {
            itemExistente.quantity =
                Math.min(10, Number(itemExistente.quantity || 1) + quantidade);
        } else {
            carrinho.push({
                id: produto.id,
                name: nome,
                price: preco,
                image: imagem,
                quantity: quantidade
            });
        }

        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));

        if (irParaCarrinho) {
            window.location.href = "Carrinho.html";
        } else {
            alert("Produto adicionado ao carrinho!");
        }
    }

    // Botão Adicionar ao carrinho
    const botaoCarrinho = document.getElementById("adicionar-carrinho");

    if (botaoCarrinho) {
        botaoCarrinho.addEventListener("click", function (evento) {
            evento.preventDefault();
            adicionarAoCarrinho(true);
        });
    }

    // Botão Comprar agora
    const botaoComprar = document.getElementById("comprar-agora");

    if (botaoComprar) {
        botaoComprar.addEventListener("click", function (evento) {
            evento.preventDefault();

            const campoQuantidade = document.getElementById("quantidade");
            const quantidade = Math.max(
                1,
                Math.min(10, Number(campoQuantidade?.value || 1))
            );

            localStorage.setItem(
                "ondeTemProdutoSelecionado",
                JSON.stringify({
                    id: produto.id,
                    name: nome,
                    price: preco,
                    image: imagem,
                    quantity: quantidade
                })
            );

            window.location.href = "pagamento.html";
        });
    }

    // Limita a quantidade entre 1 e 10
    const campoQuantidade = document.getElementById("quantidade");

    if (campoQuantidade) {
        campoQuantidade.addEventListener("change", function () {
            let quantidade = Number(campoQuantidade.value || 1);

            quantidade = Math.max(1, Math.min(10, quantidade));
            campoQuantidade.value = quantidade;
        });
    }
    // Avaliações do produto
    const ultimasAvaliacoes = document.getElementById("ultimas-avaliacoes");
    const resumoAvaliacoes = document.getElementById("resumo-avaliacoes-produto");
    const linkTodasAvaliacoes = document.getElementById("link-todas-avaliacoes");

    if (produto && window.OndeTemAvaliacoes && ultimasAvaliacoes) {
        const lista = window.OndeTemAvaliacoes.listar(produto.id);
        const resumo = window.OndeTemAvaliacoes.resumo(lista);

        linkTodasAvaliacoes.href =
            `avaliacoes.html?id=${encodeURIComponent(produto.id)}`;

        // a nota do topo usa as mesmas avaliações da seção de baixo
        if (resumo.total > 0) {
            const cheias = Math.round(resumo.media);
            estrelasElemento.textContent = "★".repeat(cheias) + "☆".repeat(5 - cheias);
            notaElemento.textContent = resumo.media.toFixed(1);
            avaliacoesElemento.textContent =
                `(${resumo.total} ${resumo.total === 1 ? "avaliação" : "avaliações"})`;
        }

        if (resumo.total === 0) {
            resumoAvaliacoes.textContent =
                "Este produto ainda não tem avaliações no Onde Tem.";
        } else {
            resumoAvaliacoes.textContent =
                `Nota média ${resumo.media.toFixed(1)} de ${resumo.total} ` +
                `${resumo.total === 1 ? "avaliação" : "avaliações"} no Onde Tem.`;
        }

        // mostra as 2 mais recentes
        lista
            .sort(function (a, b) {
                return new Date(b.data) - new Date(a.data);
            })
            .slice(0, 2)
            .forEach(function (avaliacao) {
                const item = document.createElement("div");
                item.className = "avaliacao-resumida";

                const autor = document.createElement("p");
                const nome = document.createElement("strong");
                nome.textContent = avaliacao.nome;
                const estrelasAutor = document.createElement("span");
                estrelasAutor.className = "estrelas-avaliacao";
                estrelasAutor.textContent =
                    "★".repeat(avaliacao.nota) + "☆".repeat(5 - avaliacao.nota);
                autor.append(nome, estrelasAutor);

                if (avaliacao.verificada) {
                    const selo = document.createElement("span");
                    selo.className = "etiqueta";
                    selo.textContent = "Compra verificada";
                    autor.append(selo);
                }

                const texto = document.createElement("p");
                texto.className = "texto-suave";
                texto.textContent = avaliacao.titulo || avaliacao.texto;

                item.append(autor, texto);
                ultimasAvaliacoes.appendChild(item);
            });
    }
});