document.addEventListener("DOMContentLoaded", () => {
    const OT = window.OndeTem;
    const itens = OT.obterCarrinho();
    const lista = document.querySelector("#pagamento-produtos");
    const totalEl = document.querySelector("#pagamento-total");
    const subtotalEl = document.querySelector("#pagamento-subtotal");
    const form = document.querySelector("#form-pagamento") ||
        document.querySelector("form[data-pagamento]");

    if (lista) {
        lista.replaceChildren();

        if (!itens.length) {
            const p = document.createElement("p");
            p.textContent = "Seu carrinho está vazio.";
            lista.append(p);
        } else {
            itens.forEach(item => {
                const linha = document.createElement("article");
                linha.className = "item-pagamento";

                const nome = document.createElement("strong");
                nome.textContent = item.name;

                const detalhe = document.createElement("span");
                detalhe.textContent = `${item.quantity} × ${OT.dinheiro(item.price)}`;

                const total = document.createElement("strong");
                total.textContent = OT.dinheiro(item.price * item.quantity);

                linha.append(nome, detalhe, total);
                lista.append(linha);
            });
        }
    }

    const total = OT.subtotal(itens);

    if (subtotalEl) {
        subtotalEl.textContent = OT.dinheiro(total);
    }

    if (totalEl) {
        totalEl.textContent = OT.dinheiro(total);
    }

    if (form) {
        form.addEventListener("submit", event => {
            event.preventDefault();

            if (!itens.length) {
                alert("Adicione pelo menos um produto ao carrinho antes de continuar.");
                return;
            }

            const dados = new FormData(form);

            const forma = dados.get("forma-pagamento") ||
                dados.get("pagamento") ||
                form.querySelector('input[name="forma-pagamento"]:checked')?.value ||
                form.querySelector('input[name="pagamento"]:checked')?.value ||
                "PIX";

            const pedido = {
                codigo: `OT-${Date.now().toString().slice(-8)}`,
                itens: itens.map(i => ({
                    id: i.id,
                    quantity: i.quantity
                })),
                total,
                formaPagamento: String(forma),
                status: "preparado",
                criadoEm: new Date().toISOString()
            };

            OT.salvarPedido(pedido);
            location.href = "acompanhamento.html";
        });
    }

    document.querySelectorAll("[data-finalizar-compra]").forEach(botao => {
        botao.addEventListener("click", event => {
            if (form) return;

            event.preventDefault();

            if (!itens.length) {
                alert("Adicione pelo menos um produto ao carrinho antes de continuar.");
                return;
            }

            const escolhido = document.querySelector(
                'input[name="forma-pagamento"]:checked, input[name="pagamento"]:checked'
            );

            OT.salvarPedido({
                codigo: `OT-${Date.now().toString().slice(-8)}`,
                itens: itens.map(i => ({
                    id: i.id,
                    quantity: i.quantity
                })),
                total,
                formaPagamento: botao.dataset.finalizarCompra || escolhido?.value || "PIX",
                status: "preparado",
                criadoEm: new Date().toISOString()
            });

            location.href = "acompanhamento.html";
        });
    });
});