document.addEventListener("DOMContentLoaded", () => {
    const OT = window.OndeTem;
    const pedido = OT.obterPedido();

    const produtos = (pedido?.itens || [])
        .map(i => {
            const p = OT.produtoPorId(i.id);
            return p ? { ...p, quantity: i.quantity } : null;
        })
        .filter(Boolean);

    const titulo = document.querySelector(".painel .subtitulo");
    const form = document.querySelector(".painel form");

    if (!form) return;

    const status = document.getElementById("status-pedido");
    const entregue = pedido?.status === "entregue";

    if (!pedido || !produtos.length) {
        status.innerHTML = 'Você ainda não tem um pedido para avaliar. <a href="Pag%20Itens.html">Ver produtos</a>';

        form.querySelectorAll("input, textarea, button, select").forEach(campo => {
            campo.disabled = true;
        });

        return;
    }

    if (!entregue) {
        status.innerHTML = 'Seu pedido ainda não foi entregue. Você poderá avaliar assim que receber o produto. <a href="acompanhamento.html">Acompanhar pedido</a>';

        form.querySelectorAll("input, textarea, button, select").forEach(campo => {
            campo.disabled = true;
        });

        return;
    }

    const avaliacoes = OT.ler(OT.CHAVES.avaliacao, []);
    const seletor = document.getElementById("produto-avaliado");

    produtos.forEach(p => seletor.add(new Option(p.name, p.id)));

    document.getElementById("campo-produto").hidden = produtos.length < 2;

    const escolhido = new URLSearchParams(location.search).get("produto");

    if (produtos.some(p => p.id === escolhido)) {
        seletor.value = escolhido;
    }

    function avaliacaoDoProduto(id) {
        return avaliacoes.find(a =>
            a.pedido === pedido.codigo &&
            a.produtos.length === 1 &&
            a.produtos[0] === id
        );
    }

    function carregarProduto() {
        const produto = produtos.find(p => p.id === seletor.value);
        const anterior = avaliacaoDoProduto(produto.id);

        titulo.textContent = produto.name;

        form.querySelectorAll('input[name="nota"]').forEach(n => {
            n.checked = anterior?.nota === Number(n.value);
        });

        form.querySelector("#titulo-avaliacao").value = anterior?.titulo || "";
        form.querySelector("#comentario").value = anterior?.comentario || "";

        if (anterior) {
            form.querySelector("#nome-cliente").value = anterior.nome || "";
        }

        status.textContent = anterior
            ? "Você já avaliou este produto. Pode alterar sua avaliação abaixo."
            : "Você informou que recebeu o produto. Conte como foi a sua experiência.";
    }

    seletor.addEventListener("change", carregarProduto);
    carregarProduto();

    form.addEventListener("submit", event => {
        event.preventDefault();

        const nota = form.querySelector('input[name="nota"]:checked')?.value;

        if (!nota) {
            alert("Selecione uma nota antes de concluir.");
            return;
        }

        const idProduto = seletor.value;

        const avaliacao = {
            id: `cliente-${pedido.codigo}-${idProduto}`,
            pedido: pedido.codigo,
            produtos: [idProduto],
            nota: Number(nota),
            nome: form.querySelector("#nome-cliente").value.trim() || "Cliente Onde Tem",
            titulo: form.querySelector("#titulo-avaliacao").value.trim(),
            comentario: form.querySelector("#comentario")?.value.trim() || "",
            verificada: entregue,
            data: new Date().toISOString()
        };

        const outras = avaliacoes.filter(a =>
            !(a.pedido === pedido.codigo && a.produtos.includes(idProduto))
        );

        OT.salvar(OT.CHAVES.avaliacao, [...outras, avaliacao]);

        location.href = `avaliacoes.html?id=${encodeURIComponent(idProduto)}&nova=1`;
    });
});
