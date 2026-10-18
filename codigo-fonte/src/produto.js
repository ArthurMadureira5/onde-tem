document.addEventListener("DOMContentLoaded", function () {
    const CHAVE_CARRINHO = "ondeTemCarrinho";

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
    // Avaliações do produto (avaliacoes-dados.js)
    const ultimasAvaliacoes = document.getElementById("ultimas-avaliacoes");
    const resumoAvaliacoes = document.getElementById("resumo-avaliacoes-produto");
    const linkTodasAvaliacoes = document.getElementById("link-todas-avaliacoes");

    if (produto && window.OndeTemAvaliacoes && ultimasAvaliacoes) {
        const lista = window.OndeTemAvaliacoes.listar(produto.id);
        const resumo = window.OndeTemAvaliacoes.resumo(lista);

        linkTodasAvaliacoes.href =
            `avaliacoes.html?id=${encodeURIComponent(produto.id)}`;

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
                autor.append(nome, ` · ${"★".repeat(avaliacao.nota)}`);

                if (avaliacao.verificada) {
                    const selo = document.createElement("span");
                    selo.className = "etiqueta";
                    selo.textContent = "Compra verificada";
                    autor.append(" ", selo);
                }

                const texto = document.createElement("p");
                texto.className = "texto-suave";
                texto.textContent = avaliacao.titulo || avaliacao.texto;

                item.append(autor, texto);
                ultimasAvaliacoes.appendChild(item);
            });
    }
});