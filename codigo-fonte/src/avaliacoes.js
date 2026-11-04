document.addEventListener("DOMContentLoaded", () => {
    const AV = window.OndeTemAvaliacoes;
    const parametros = new URLSearchParams(location.search);
    const idProduto = parametros.get("id") || "";

    let produto = window.OndeTem
        ? window.OndeTem.produtoPorId(idProduto)
        : null;

    if (!produto && typeof produtos !== "undefined") {
        produto = produtos.find(p => p.id === idProduto) || null;
    }

    const lista = document.getElementById("lista-avaliacoes");
    const quantidade = document.getElementById("quantidade-filtrada");
    const ordenar = document.getElementById("ordenar-avaliacoes");
    const soVerificadas = document.getElementById("so-verificadas");

    let notaFiltro = "todas";

    if (!produto) {
        document.getElementById("nome-produto").textContent = "Produto não encontrado";

        lista.innerHTML = '<p class="sem-avaliacoes">Não encontramos este produto. <a href="Pag%20Itens.html">Ver produtos</a></p>';

        quantidade.hidden = true;

        return;
    }

    const paginaProduto = `produto.html?id=${encodeURIComponent(produto.id)}`;

    document.getElementById("link-voltar").href = paginaProduto;
    document.getElementById("link-voltar-produto").href = paginaProduto;

    if (parametros.get("nova") === "1") {
        const aviso = document.getElementById("aviso-publicada");

        aviso.hidden = false;

        const pedido = window.OndeTem?.obterPedido();
        const salvas = window.OndeTem?.ler(AV.CHAVE_AVALIACOES, []) || [];

        const faltando = (pedido?.itens || []).find(i =>
            !salvas.some(s => s.pedido === pedido.codigo && s.produtos.includes(i.id))
        );

        if (faltando) {
            const link = document.createElement("a");

            link.href = `avaliacao.html?produto=${encodeURIComponent(faltando.id)}`;
            link.textContent = " Avaliar o próximo produto do pedido";

            aviso.appendChild(link);
        }
    }

    function estrelas(nota) {
        const cheias = Math.round(nota);

        return "★".repeat(cheias) + "☆".repeat(5 - cheias);
    }

    function dataPorExtenso(data) {
        const d = new Date(data.length === 10 ? data + "T12:00:00" : data);

        if (isNaN(d)) return "";

        return d.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }

    function avatar(nome) {
        const cores = [
            "#176b8a",
            "#9db523",
            "#e07a2f",
            "#7b2ff7",
            "#2e7d32",
            "#c2185b"
        ];

        const partes = nome.trim().split(" ");

        const iniciais = (
            partes[0][0] +
            (partes.length > 1 ? partes[partes.length - 1][0] : "")
        ).toUpperCase();

        let soma = 0;

        for (const letra of nome) {
            soma += letra.charCodeAt(0);
        }

        return {
            iniciais,
            cor: cores[soma % cores.length]
        };
    }

    function preencherResumo(todas) {
        const r = AV.resumo(todas);

        document.title = `Avaliações de ${produto.name} | Onde Tem`;
        document.getElementById("nome-produto").textContent = produto.name;
        document.getElementById("loja-produto").textContent = produto.store || produto.category || "";

        const foto = document.getElementById("foto-produto");

        foto.src = produto.image;
        foto.alt = produto.name;

        document.getElementById("media-avaliacoes").textContent = r.media.toFixed(1);
        document.getElementById("estrelas-media").textContent = estrelas(r.media);

        document.getElementById("total-avaliacoes").textContent =
            `${r.total} ${r.total === 1 ? "avaliação" : "avaliações"}`;

        const barras = document.getElementById("barras-notas");

        barras.replaceChildren();

        [5, 4, 3, 2, 1].forEach(nota => {
            const qtd = r.contagem[nota];
            const porcentagem = r.total ? (qtd / r.total) * 100 : 0;
            const item = document.createElement("li");

            item.innerHTML = `
                <span class="barra-rotulo">${nota} <span class="estrela">★</span></span>
                <span class="barra"><span style="width: ${porcentagem}%"></span></span>
                <span class="barra-qtd">${qtd}</span>
            `;

            barras.appendChild(item);
        });
    }

    function criarCard(a) {
        const card = document.createElement("article");

        card.className = "card-avaliacao";

        const { iniciais, cor } = avatar(a.nome);

        const cabecalho = document.createElement("div");

        cabecalho.className = "card-topo";

        cabecalho.innerHTML = `
            <span class="avatar" style="background-color: ${cor}">${iniciais}</span>
            <div class="card-autor">
                <p><strong></strong>${a.verificada ? '<span class="selo-verificada">✓ Compra verificada</span>' : ""}</p>
                <span class="estrelas">${estrelas(a.nota)}</span>
            </div>
            <time class="card-data" datetime="${a.data}">${dataPorExtenso(a.data)}</time>
        `;

        cabecalho.querySelector("strong").textContent = a.nome;

        card.appendChild(cabecalho);

        if (a.titulo) {
            const titulo = document.createElement("h2");

            titulo.className = "card-titulo";
            titulo.textContent = a.titulo;

            card.appendChild(titulo);
        }

        if (a.texto) {
            const texto = document.createElement("p");

            texto.className = "card-texto";
            texto.textContent = a.texto;

            card.appendChild(texto);
        }

        const util = document.createElement("div");

        util.className = "card-util";

        util.innerHTML = `
            <span>Esta avaliação foi útil?</span>
            <button type="button" data-voto="sim" class="${a.voto === "sim" ? "votado" : ""}">Sim (${a.util})</button>
            <button type="button" data-voto="nao" class="${a.voto === "nao" ? "votado" : ""}">Não</button>
        `;

        util.querySelectorAll("button").forEach(botao => {
            botao.addEventListener("click", () => {
                AV.votar(a.id, botao.dataset.voto);
                mostrarAvaliacoes();
            });
        });

        card.appendChild(util);

        return card;
    }

    function mostrarAvaliacoes() {
        const todas = AV.listar(produto.id);

        preencherResumo(todas);

        let filtradas = todas.filter(a =>
            (notaFiltro === "todas" || a.nota === Number(notaFiltro)) &&
            (!soVerificadas.checked || a.verificada)
        );

        const ordem = ordenar.value;

        filtradas.sort((a, b) => {
            if (ordem === "antigas") return new Date(a.data) - new Date(b.data);
            if (ordem === "maior-nota") return b.nota - a.nota;
            if (ordem === "menor-nota") return a.nota - b.nota;
            if (ordem === "uteis") return b.util - a.util;

            return new Date(b.data) - new Date(a.data);
        });

        quantidade.textContent =
            `${filtradas.length} ${filtradas.length === 1 ? "avaliação" : "avaliações"}`;

        lista.replaceChildren();

        if (filtradas.length === 0) {
            const vazio = document.createElement("p");

            vazio.className = "sem-avaliacoes";

            vazio.textContent = todas.length
                ? "Nenhuma avaliação com esses filtros."
                : "Este produto ainda não tem avaliações. Compre e seja o primeiro a avaliar!";

            lista.appendChild(vazio);

            return;
        }

        filtradas.forEach(a => lista.appendChild(criarCard(a)));
    }

    document.querySelectorAll(".filtro-nota").forEach(botao => {
        botao.addEventListener("click", () => {
            notaFiltro = botao.dataset.nota;

            document.querySelectorAll(".filtro-nota").forEach(b => {
                b.classList.toggle("ativo", b === botao);
            });

            mostrarAvaliacoes();
        });
    });

    soVerificadas.addEventListener("change", mostrarAvaliacoes);
    ordenar.addEventListener("change", mostrarAvaliacoes);

    mostrarAvaliacoes();
});