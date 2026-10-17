// elementos da pagina
const formsBusca = document.querySelectorAll('.busca-topo, .busca-destaque');
const camposBusca = document.querySelectorAll('input[name="busca"]');
const grupos = document.querySelectorAll('.grupo');
const semResultado = document.querySelector('.sem-resultado');
const vitrine = document.querySelector('.vitrine');

// deixa o texto minusculo e sem acento
function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}

// busca dos produtos
function filtrarProdutos(termo) {
    const busca = normalizar(termo);
    let encontrou = false;

    grupos.forEach(function (grupo) {
        const categoria = normalizar(grupo.querySelector('h2').textContent);
        const produtos = grupo.querySelectorAll('.produto');
        let visiveis = 0;

        produtos.forEach(function (produto) {
            const nome = normalizar(produto.dataset.nome || '');
            const mostrar = nome.includes(busca) || categoria.includes(busca);
            produto.hidden = !mostrar;
            if (mostrar) visiveis++;
        });

        // esconde o grupo se nenhum produto aparecer
        grupo.hidden = visiveis === 0;
        if (visiveis > 0) encontrou = true;
    });

    // mensagem de nenhum resultado
    semResultado.hidden = encontrou;
    semResultado.querySelector('span').textContent = termo.trim();
}

// mantem os dois campos com o mesmo texto
function sincronizarCampos(valor) {
    camposBusca.forEach(function (campo) {
        if (campo.value !== valor) campo.value = valor;
    });
}

formsBusca.forEach(function (form) {
    const campo = form.querySelector('input[name="busca"]');

    // filtra enquanto digita
    campo.addEventListener('input', function () {
        sincronizarCampos(campo.value);
        filtrarProdutos(campo.value);
    });

    // filtra ao enviar e rola ate os produtos
    form.addEventListener('submit', function (evento) {
        evento.preventDefault();
        sincronizarCampos(campo.value);
        filtrarProdutos(campo.value);
        vitrine.scrollIntoView({ behavior: 'smooth' });
    });
});

// duplica as lojas para a faixa girar sem corte
const faixa = document.querySelector('.lojas-faixa');
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (faixa && !reduzirMovimento) {
    faixa.querySelectorAll('.loja').forEach(function (loja) {
        const copia = loja.cloneNode(true);
        copia.setAttribute('aria-hidden', 'true');
        copia.setAttribute('tabindex', '-1');
        faixa.appendChild(copia);
    });
}
