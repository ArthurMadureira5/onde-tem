document.addEventListener("DOMContentLoaded", () => {
    const OT = window.OndeTem;
    const CHAVE_PRODUTOS = OT.CHAVES.produtosVendedor;

    const form = document.querySelector("#form-produto");
    const tituloForm = document.querySelector("#titulo-formulario");
    const botaoSalvar = document.querySelector("#botao-salvar");
    const botaoCancelar = document.querySelector("#cancelar-edicao");
    const mensagem = document.querySelector("#mensagem-produto");
    const listaProdutos = document.querySelector("#lista-produtos");
    const semProdutos = document.querySelector("#sem-produtos");
    const listaPedidos = document.querySelector("#lista-pedidos");
    const semPedidos = document.querySelector("#sem-pedidos");

    const nomesStatus = {
        preparado: "Em preparação",
        rota: "Em rota",
        entregue: "Entregue"
    };

    let lista = [];
    let pedidos = [];
    let idEmEdicao = "";

    function carregarProdutos() {
        const salvos = OT.ler(CHAVE_PRODUTOS, null);

        if (Array.isArray(salvos)) return salvos;

        return produtos.map(produto => ({ ...produto }));
    }

    function carregarDados() {
        lista = carregarProdutos();
        pedidos = OT.obterPedidos();
    }

    function salvarProdutos() {
        OT.salvar(CHAVE_PRODUTOS, lista);
    }

    function mostrarMensagem(texto) {
        mensagem.textContent = texto;
        mensagem.hidden = false;

        setTimeout(() => {
            mensagem.hidden = true;
        }, 2500);
    }

    function atualizarResumo() {
        const faturamento = pedidos.reduce((soma, pedido) => soma + Number(pedido.total || 0), 0);
        const vendidos = pedidos.reduce((soma, pedido) => soma + (pedido.itens || []).reduce((total, item) => total + Number(item.quantity || 0), 0), 0);

        document.querySelector("#total-produtos").textContent = lista.length;
        document.querySelector("#total-vendidos").textContent = vendidos;
        document.querySelector("#total-faturamento").textContent = OT.dinheiro(faturamento);
    }

    function criarCelula(conteudo) {
        const td = document.createElement("td");

        if (conteudo instanceof Node) {
            td.append(conteudo);
        } else {
            td.textContent = conteudo;
        }

        return td;
    }

    function criarBotao(texto, classe, acao) {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = classe;
        botao.textContent = texto;
        botao.addEventListener("click", acao);

        return botao;
    }

    function renderizarProdutos() {
        listaProdutos.replaceChildren();
        semProdutos.hidden = lista.length > 0;

        lista.forEach(produto => {
            const linha = document.createElement("tr");
            linha.classList.toggle("em-edicao", produto.id === idEmEdicao);

            const info = document.createElement("div");
            info.className = "produto-tabela";

            const imagem = document.createElement("img");
            imagem.src = produto.image || "img/logo-colorida.svg";
            imagem.alt = "";

            const nome = document.createElement("span");
            nome.textContent = produto.name;

            info.append(imagem, nome);

            const preco = document.createElement("div");

            if (Number(produto.oldPrice) > Number(produto.price)) {
                const antigo = document.createElement("span");
                antigo.className = "preco-antigo-tabela";
                antigo.textContent = OT.dinheiro(produto.oldPrice);
                preco.append(antigo);
            }

            const atual = document.createElement("strong");
            atual.textContent = OT.dinheiro(produto.price);
            preco.append(atual);

            const acoes = document.createElement("div");
            acoes.className = "acoes-tabela";
            acoes.append(
                criarBotao("Editar", "botao-tabela", () => editarProduto(produto.id)),
                criarBotao("Excluir", "botao-tabela botao-excluir", () => excluirProduto(produto.id))
            );

            linha.append(
                criarCelula(info),
                criarCelula(produto.category),
                criarCelula(preco),
                criarCelula(acoes)
            );

            listaProdutos.append(linha);
        });

        atualizarResumo();
    }

    function renderizarPedidos() {
        listaPedidos.replaceChildren();
        semPedidos.hidden = pedidos.length > 0;

        pedidos.forEach(pedido => {
            const linha = document.createElement("tr");

            const status = document.createElement("select");
            status.className = "status-pedido";
            status.setAttribute("aria-label", `Status do pedido ${pedido.codigo}`);

            Object.entries(nomesStatus).forEach(([valor, texto]) => {
                const opcao = document.createElement("option");
                opcao.value = valor;
                opcao.textContent = texto;
                opcao.selected = pedido.status === valor;
                status.append(opcao);
            });

            status.addEventListener("change", () => {
                pedido.status = status.value;
                OT.atualizarPedido(pedido);
            });

            const data = pedido.criadoEm
                ? new Date(pedido.criadoEm).toLocaleDateString("pt-BR")
                : "-";

            linha.append(
                criarCelula(`#${pedido.codigo}`),
                criarCelula(data),
                criarCelula(pedido.formaPagamento || "-"),
                criarCelula(OT.dinheiro(pedido.total)),
                criarCelula(status)
            );

            listaPedidos.append(linha);
        });

        atualizarResumo();
    }

    function renderizarTudo() {
        renderizarProdutos();
        renderizarPedidos();
    }

    function limparFormulario() {
        form.reset();
        idEmEdicao = "";
        form.elements.id.value = "";
        tituloForm.textContent = "Anunciar produto";
        botaoSalvar.textContent = "+ Salvar produto";
        botaoCancelar.hidden = true;
        renderizarProdutos();
    }

    function editarProduto(id) {
        const produto = lista.find(item => item.id === id);

        if (!produto) return;

        idEmEdicao = id;
        form.elements.id.value = produto.id;
        form.elements.nome.value = produto.name;
        form.elements.loja.value = produto.store || "";
        form.elements.categoria.value = produto.category;
        form.elements.precoAntigo.value = produto.oldPrice || "";
        form.elements.preco.value = produto.price;
        form.elements.imagem.value = produto.image || "";
        form.elements.descricao.value = produto.description || "";
        form.elements.frete.checked = Boolean(produto.freeShipping);

        tituloForm.textContent = `Editar produto: ${produto.name}`;
        botaoSalvar.textContent = "Salvar alterações";
        botaoCancelar.hidden = false;

        renderizarProdutos();
        form.scrollIntoView({ behavior: "smooth", block: "start" });
        form.elements.nome.focus({ preventScroll: true });
    }

    function excluirProduto(id) {
        lista = lista.filter(item => item.id !== id);
        salvarProdutos();

        if (idEmEdicao === id) {
            limparFormulario();
        } else {
            renderizarProdutos();
        }
    }

    function calcularDesconto(antigo, atual) {
        if (!(antigo > atual)) return "";

        return `${Math.round((1 - atual / antigo) * 100)}% OFF`;
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const dados = new FormData(form);
        const id = String(dados.get("id") || "");
        const existente = lista.find(item => item.id === id);

        const nome = String(dados.get("nome")).trim();
        const loja = String(dados.get("loja")).trim();
        const categoria = String(dados.get("categoria"));
        const precoAntigo = Number(dados.get("precoAntigo")) || 0;
        const preco = Number(dados.get("preco"));

        if (!nome || !loja || !categoria || !(preco > 0)) return;

        const produto = {
            ...(existente || { rating: 0, reviews: 0 }),
            id: existente ? existente.id : `produto-${Date.now()}`,
            name: nome,
            store: loja,
            category: categoria,
            oldPrice: precoAntigo,
            price: preco,
            image: String(dados.get("imagem")).trim(),
            description: String(dados.get("descricao")).trim(),
            freeShipping: dados.get("frete") === "on",
            badge: calcularDesconto(precoAntigo, preco) || (existente && !existente.oldPrice ? existente.badge : "")
        };

        if (existente) {
            lista = lista.map(item => item.id === produto.id ? produto : item);
        } else {
            lista.push(produto);
        }

        salvarProdutos();
        limparFormulario();
        mostrarMensagem(existente ? "Produto atualizado com sucesso." : "Produto anunciado com sucesso.");
    });

    botaoCancelar.addEventListener("click", limparFormulario);

    window.addEventListener("storage", event => {
        if (event.key === CHAVE_PRODUTOS || event.key === OT.CHAVES.pedidos || event.key === OT.CHAVES.pedido) {
            carregarDados();
            renderizarTudo();
        }
    });

    window.addEventListener("pageshow", event => {
        if (event.persisted) {
            carregarDados();
            renderizarTudo();
        }
    });

    carregarDados();
    salvarProdutos();
    renderizarTudo();
});
