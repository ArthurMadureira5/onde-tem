document.addEventListener("DOMContentLoaded", () => {
    const OT = window.OndeTem;
    const CHAVE_PRODUTOS = "ondeTemProdutosVendedor";
    const CHAVE_PEDIDOS = "ondeTemPedidosVendedor";

    const form = document.querySelector("#form-produto");
    const tituloForm = document.querySelector("#titulo-formulario");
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

    function carregarProdutos() {
        const salvos = OT.ler(CHAVE_PRODUTOS, null);

        if (Array.isArray(salvos)) return salvos;

        return Object.values(OT.todosProdutos()).map(p => ({
            id: p.id,
            nome: p.name,
            categoria: p.category,
            precoAntigo: p.oldPrice || 0,
            preco: p.price,
            imagem: p.image,
            descricao: p.description || ""
        }));
    }

    function carregarPedidos() {
        const pedidos = OT.ler(CHAVE_PEDIDOS, []);
        const lista = Array.isArray(pedidos) ? pedidos : [];
        const atual = OT.obterPedido();

        if (atual && atual.codigo) {
            const existente = lista.find(p => p.codigo === atual.codigo);

            if (existente) {
                existente.status = atual.status;
            } else {
                lista.unshift(atual);
            }
        }

        return lista;
    }

    let produtos = carregarProdutos();
    let pedidos = carregarPedidos();

    function salvarProdutos() {
        OT.salvar(CHAVE_PRODUTOS, produtos);
    }

    function salvarPedidos() {
        OT.salvar(CHAVE_PEDIDOS, pedidos);
    }

    function mostrarMensagem(texto) {
        mensagem.textContent = texto;
        mensagem.hidden = false;

        setTimeout(() => {
            mensagem.hidden = true;
        }, 2500);
    }

    function atualizarResumo() {
        const faturamento = pedidos.reduce((soma, p) => soma + Number(p.total || 0), 0);

        document.querySelector("#total-produtos").textContent = produtos.length;
        document.querySelector("#total-pedidos").textContent = pedidos.length;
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
        semProdutos.hidden = produtos.length > 0;

        produtos.forEach(produto => {
            const linha = document.createElement("tr");

            const info = document.createElement("div");
            info.className = "produto-tabela";

            const imagem = document.createElement("img");
            imagem.src = produto.imagem || "img/logo-colorida.svg";
            imagem.alt = "";

            const nome = document.createElement("span");
            nome.textContent = produto.nome;

            info.append(imagem, nome);

            const preco = document.createElement("div");

            if (Number(produto.precoAntigo) > Number(produto.preco)) {
                const antigo = document.createElement("span");
                antigo.className = "preco-antigo-tabela";
                antigo.textContent = OT.dinheiro(produto.precoAntigo);
                preco.append(antigo);
            }

            const atual = document.createElement("strong");
            atual.textContent = OT.dinheiro(produto.preco);
            preco.append(atual);

            const acoes = document.createElement("div");
            acoes.className = "acoes-tabela";
            acoes.append(
                criarBotao("Editar", "botao-tabela", () => editarProduto(produto.id)),
                criarBotao("Excluir", "botao-tabela botao-excluir", () => excluirProduto(produto.id))
            );

            linha.append(
                criarCelula(info),
                criarCelula(produto.categoria),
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
                salvarPedidos();

                const atual = OT.obterPedido();

                if (atual && atual.codigo === pedido.codigo) {
                    atual.status = status.value;
                    OT.salvarPedido(atual);
                }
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

    function limparFormulario() {
        form.reset();
        form.elements.id.value = "";
        tituloForm.textContent = "Anunciar produto";
        botaoCancelar.hidden = true;
    }

    function editarProduto(id) {
        const produto = produtos.find(p => p.id === id);

        if (!produto) return;

        form.elements.id.value = produto.id;
        form.elements.nome.value = produto.nome;
        form.elements.categoria.value = produto.categoria;
        form.elements.precoAntigo.value = produto.precoAntigo || "";
        form.elements.preco.value = produto.preco;
        form.elements.imagem.value = produto.imagem || "";
        form.elements.descricao.value = produto.descricao || "";

        tituloForm.textContent = "Editar produto";
        botaoCancelar.hidden = false;
        form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function excluirProduto(id) {
        const produto = produtos.find(p => p.id === id);

        if (!produto || !confirm(`Deseja excluir "${produto.nome}"?`)) return;

        produtos = produtos.filter(p => p.id !== id);
        salvarProdutos();
        renderizarProdutos();

        if (form.elements.id.value === id) limparFormulario();
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const dados = new FormData(form);
        const id = dados.get("id");

        const produto = {
            id: id || `produto-${Date.now()}`,
            nome: String(dados.get("nome")).trim(),
            categoria: String(dados.get("categoria")),
            precoAntigo: Number(dados.get("precoAntigo")) || 0,
            preco: Number(dados.get("preco")),
            imagem: String(dados.get("imagem")).trim(),
            descricao: String(dados.get("descricao")).trim()
        };

        if (!produto.nome || !produto.categoria || !(produto.preco > 0)) return;

        if (id) {
            produtos = produtos.map(p => p.id === id ? produto : p);
            mostrarMensagem("Produto atualizado com sucesso.");
        } else {
            produtos.push(produto);
            mostrarMensagem("Produto anunciado com sucesso.");
        }

        salvarProdutos();
        renderizarProdutos();
        limparFormulario();
    });

    botaoCancelar.addEventListener("click", limparFormulario);

    salvarPedidos();
    renderizarProdutos();
    renderizarPedidos();
});
