document.addEventListener("DOMContentLoaded", () => {
    const OT = window.OndeTem;
    const root = document.querySelector("#carrinho");

    if (!root) return;

    const CHAVE = "ondeTemCarrinho";

    function lerItens() {
        try {
            const dados = JSON.parse(localStorage.getItem(CHAVE) || "[]");

            if (!Array.isArray(dados)) return [];

            return dados.map(item => {
                const cadastro = OT?.produtoPorId?.(item.id);
                const base = cadastro || item;
                const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));

                return {
                    id: String(item.id ?? base.id ?? ""),
                    name: item.name || base.name || "Produto",
                    price: Number(item.price ?? base.price ?? 0),
                    image: item.image || base.image || "",
                    quantity
                };
            }).filter(item => item.id && Number.isFinite(item.price) && item.price >= 0);
        } catch {
            return [];
        }
    }

    function salvarItens(itens) {
        localStorage.setItem(CHAVE, JSON.stringify(itens.map(({ id, name, price, image, quantity }) => ({
            id,
            name,
            price,
            image,
            quantity
        }))));
    }

    function dinheiro(valor) {
        return OT?.dinheiro
            ? OT.dinheiro(valor)
            : Number(valor || 0).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });
    }

    function renderizar() {
        const itens = lerItens();

        root.replaceChildren();

        if (!itens.length) {
            const sec = document.createElement("section");
            sec.className = "carrinho-vazio";

            const h = document.createElement("h1");
            h.textContent = "Seu carrinho está vazio";

            const p = document.createElement("p");
            p.textContent = "Explore os produtos e adicione seus favoritos.";

            const a = document.createElement("a");
            a.className = "botao";
            a.href = "Pag%20Itens.html";
            a.textContent = "Ver produtos";

            sec.append(h, p, a);
            root.append(sec);

            return;
        }

        const sec = document.createElement("section");
        sec.className = "conteudo-carrinho";

        const h = document.createElement("h1");
        h.textContent = "Meu carrinho";

        const layout = document.createElement("div");
        layout.className = "layout-carrinho";

        const lista = document.createElement("div");
        lista.className = "lista-itens";

        itens.forEach(item => {
            const linha = document.createElement("article");
            linha.className = "item";

            const imagem = document.createElement("div");
            imagem.className = "item-imagem";

            if (item.image) {
                const img = document.createElement("img");
                img.src = item.image;
                img.alt = item.name;
                img.onerror = () => {
                    imagem.replaceChildren();
                    imagem.textContent = item.name;
                };

                imagem.append(img);
            } else {
                imagem.textContent = item.name;
            }

            const detalhes = document.createElement("div");

            const nome = document.createElement("h2");
            nome.textContent = item.name;

            const preco = document.createElement("p");
            preco.className = "preco-unitario";
            preco.textContent = `${dinheiro(item.price)} cada`;

            const acoes = document.createElement("div");
            acoes.className = "acoes-item";

            const quantidade = document.createElement("div");
            quantidade.className = "quantidade";

            const alterar = delta => {
                const atualizados = lerItens();
                const alvo = atualizados.find(i => i.id === item.id);

                if (!alvo) return;

                alvo.quantity += delta;

                salvarItens(atualizados.filter(i => i.quantity > 0));
                renderizar();
            };

            const menos = document.createElement("button");
            menos.type = "button";
            menos.textContent = "−";
            menos.setAttribute("aria-label", `Diminuir ${item.name}`);
            menos.addEventListener("click", () => alterar(-1));

            const qtd = document.createElement("span");
            qtd.textContent = String(item.quantity);

            const mais = document.createElement("button");
            mais.type = "button";
            mais.textContent = "+";
            mais.setAttribute("aria-label", `Aumentar ${item.name}`);
            mais.addEventListener("click", () => alterar(1));

            const remover = document.createElement("button");
            remover.type = "button";
            remover.className = "remover";
            remover.textContent = "Remover";

            remover.addEventListener("click", () => {
                salvarItens(lerItens().filter(i => i.id !== item.id));
                renderizar();
            });

            quantidade.append(menos, qtd, mais);
            acoes.append(quantidade, remover);
            detalhes.append(nome, preco, acoes);

            const totalItem = document.createElement("p");
            totalItem.className = "total-item";
            totalItem.textContent = dinheiro(item.price * item.quantity);

            linha.append(imagem, detalhes, totalItem);
            lista.append(linha);
        });

        const subtotal = itens.reduce((sum, item) => sum + item.price * item.quantity, 0);

        const resumo = document.createElement("aside");
        resumo.className = "resumo";

        const tituloResumo = document.createElement("h2");
        tituloResumo.textContent = "Resumo da compra";

        const linhaSubtotal = document.createElement("div");
        linhaSubtotal.className = "linha-resumo";

        const textoSubtotal = document.createElement("span");
        textoSubtotal.textContent = "Subtotal";

        const valorSubtotal = document.createElement("span");
        valorSubtotal.textContent = dinheiro(subtotal);

        linhaSubtotal.append(textoSubtotal, valorSubtotal);

        const total = document.createElement("div");
        total.className = "linha-resumo linha-total";

        const textoTotal = document.createElement("span");
        textoTotal.textContent = "Total";

        const valorTotal = document.createElement("span");
        valorTotal.textContent = dinheiro(subtotal);

        total.append(textoTotal, valorTotal);

        const pagar = document.createElement("a");
        pagar.className = "botao";
        pagar.href = "pagamento.html";
        pagar.textContent = "Ir para pagamento";

        const continuar = document.createElement("a");
        continuar.className = "botao botao-secundario";
        continuar.href = "Pag%20Itens.html";
        continuar.textContent = "Continuar comprando";

        resumo.append(tituloResumo, linhaSubtotal, total, pagar, continuar);
        layout.append(lista, resumo);
        sec.append(h, layout);
        root.append(sec);
    }

    renderizar();
});