(() => {
    const produtos = {
        "iphone-11-pro": {
            id: "iphone-11-pro",
            name: "iPhone 11 Pro",
            category: "Celulares",
            oldPrice: 1299.00,
            price: 899.90,
            rating: 4.8,
            reviews: 126,
            image: "img/produtos/iphone-11-pro.png",
            description: "iPhone 11 Pro. Confira as condições e a disponibilidade na loja.",
            details: [
                "Produto da categoria Celulares.",
                "Consulte garantia e disponibilidade com a loja.",
                "Prazo e custo de entrega dependem do endereço."
            ]
        },
        "galaxy-s23": {
            id: "galaxy-s23",
            name: "Galaxy S23",
            category: "Celulares",
            oldPrice: 620.00,
            price: 459.00,
            rating: 4.7,
            reviews: 98,
            image: "img/produtos/galaxy-s23.png",
            description: "Samsung Galaxy S23. Confira as condições e a disponibilidade na loja.",
            details: [
                "Produto da categoria Celulares.",
                "Consulte garantia e disponibilidade com a loja.",
                "Prazo e custo de entrega dependem do endereço."
            ]
        },
        "tv-samsung": {
            id: "tv-samsung",
            name: "TV Samsung",
            category: "TVs",
            oldPrice: 3200.00,
            price: 1000.90,
            rating: 4.6,
            reviews: 74,
            image: "img/produtos/tv-samsung.jpg",
            description: "TV Samsung. Confira o modelo, as condições e a disponibilidade na loja.",
            details: [
                "Produto da categoria TVs.",
                "Verifique tamanho e especificações do modelo.",
                "Prazo e custo de entrega dependem do endereço."
            ]
        },
        "tv-lg-43": {
            id: "tv-lg-43",
            name: 'TV LG 43"',
            category: "TVs",
            oldPrice: 2000.00,
            price: 860.99,
            rating: 4.6,
            reviews: 63,
            image: "img/produtos/tv-lg.png",
            description: 'TV LG 43". Confira o modelo, as condições e a disponibilidade na loja.',
            details: [
                "Produto da categoria TVs.",
                "Verifique as especificações do modelo.",
                "Prazo e custo de entrega dependem do endereço."
            ]
        },
        "playstation-5": {
            id: "playstation-5",
            name: "PlayStation 5",
            category: "Consoles",
            oldPrice: 4200.00,
            price: 3400.99,
            rating: 4.9,
            reviews: 210,
            image: "img/produtos/playstation-5.png",
            description: "PlayStation 5. Confira as condições e a disponibilidade na loja.",
            details: [
                "Produto da categoria Consoles.",
                "Confira os itens incluídos na embalagem.",
                "Prazo e custo de entrega dependem do endereço."
            ]
        },
        "xbox-series-x": {
            id: "xbox-series-x",
            name: "Xbox Series X",
            category: "Consoles",
            oldPrice: 4000.00,
            price: 3600.99,
            rating: 4.8,
            reviews: 143,
            image: "img/produtos/xbox-series-x.jpg",
            description: "Xbox Series X. Confira as condições e a disponibilidade na loja.",
            details: [
                "Produto da categoria Consoles.",
                "Confira os itens incluídos na embalagem.",
                "Prazo e custo de entrega dependem do endereço."
            ]
        }
    };

    const CHAVES = {
        carrinho: "ondeTemCarrinho",
        produto: "ondeTemProdutoSelecionado",
        pedido: "ondeTemPedidoAtual",
        pedidos: "ondeTemPedidos",
        produtosVendedor: "ondeTemProdutosVendedor",
        avaliacao: "ondeTemAvaliacoes"
    };

    function ler(chave, padrao) {
        try {
            const valor = localStorage.getItem(chave);
            return valor === null ? padrao : JSON.parse(valor);
        } catch {
            return padrao;
        }
    }

    function salvar(chave, valor) {
        localStorage.setItem(chave, JSON.stringify(valor));
    }

    function dinheiro(valor) {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    function todosProdutos() {
        return produtos;
    }

    function produtoPorId(id) {
        return produtos[id] || null;
    }

    function obterProdutoSelecionado() {
        const params = new URLSearchParams(location.search);
        const id = params.get("id") || ler(CHAVES.produto, "iphone-11-pro");

        return produtoPorId(id) || produtos["iphone-11-pro"];
    }

    function obterCarrinho() {
        const itens = ler(CHAVES.carrinho, []);

        return Array.isArray(itens) ? itens.filter(i =>
            i && produtos[i.id] && Number(i.quantity) > 0
        ).map(i => ({
            ...produtos[i.id],
            quantity: Math.max(1, Math.floor(Number(i.quantity) || 1))
        })) : [];
    }

    function salvarCarrinho(itens) {
        salvar(CHAVES.carrinho, itens.map(i => ({
            id: i.id,
            quantity: Math.max(1, Math.floor(Number(i.quantity) || 1))
        })));
    }

    function adicionarAoCarrinho(id, quantidade = 1) {
        const produto = produtoPorId(id);

        if (!produto) return;

        const qtd = Math.max(1, Math.floor(Number(quantidade) || 1));
        const itens = obterCarrinho();
        const existente = itens.find(i => i.id === id);

        if (existente) {
            existente.quantity += qtd;
        } else {
            itens.push({ ...produto, quantity: qtd });
        }

        salvarCarrinho(itens);
    }

    function subtotal(itens) {
        return itens.reduce((soma, item) => soma + item.price * item.quantity, 0);
    }

    function obterPedido() {
        return ler(CHAVES.pedido, null);
    }

    function obterPedidos() {
        const lista = ler(CHAVES.pedidos, []);
        const pedidos = Array.isArray(lista) ? lista : [];
        const atual = obterPedido();

        if (atual && atual.codigo && !pedidos.some(p => p.codigo === atual.codigo)) {
            pedidos.unshift(atual);
        }

        return pedidos;
    }

    function atualizarPedido(pedido) {
        const pedidos = obterPedidos();
        const posicao = pedidos.findIndex(p => p.codigo === pedido.codigo);

        if (posicao >= 0) {
            pedidos[posicao] = pedido;
        } else {
            pedidos.unshift(pedido);
        }

        salvar(CHAVES.pedidos, pedidos);

        const atual = obterPedido();

        if (atual && atual.codigo === pedido.codigo) {
            salvar(CHAVES.pedido, pedido);
        }
    }

    function salvarPedido(pedido) {
        salvar(CHAVES.pedido, pedido);
        atualizarPedido(pedido);
    }

    function aplicarProdutosVendedor() {
        const lista = ler(CHAVES.produtosVendedor, null);

        if (!Array.isArray(lista)) return;

        lista.forEach(item => {
            const atual = produtos[item.id] || {};

            produtos[item.id] = {
                ...atual,
                id: item.id,
                name: item.name,
                category: item.category,
                oldPrice: item.oldPrice || 0,
                price: item.price,
                rating: atual.rating || item.rating || 0,
                reviews: atual.reviews || item.reviews || 0,
                image: item.image,
                description: item.description || atual.description || "",
                details: atual.details || []
            };
        });
    }

    aplicarProdutosVendedor();

    window.OndeTem = {
        produtos,
        CHAVES,
        ler,
        salvar,
        dinheiro,
        todosProdutos,
        produtoPorId,
        obterProdutoSelecionado,
        obterCarrinho,
        salvarCarrinho,
        adicionarAoCarrinho,
        subtotal,
        obterPedido,
        obterPedidos,
        atualizarPedido,
        salvarPedido
    };
})();