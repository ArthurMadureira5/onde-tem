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

// carrinho (mesma chave usada no Carrinho.html)
const CHAVE_CARRINHO = 'ondeTemCarrinho';
const contadorCarrinho = document.querySelector('.contador-carrinho');

function lerCarrinho() {
    try {
        const itens = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
        return Array.isArray(itens) ? itens : [];
    } catch (erro) {
        return [];
    }
}

// mostra quantos itens tem no carrinho
function atualizarContador() {
    const total = lerCarrinho().reduce(function (soma, item) {
        return soma + Number(item.quantity || 0);
    }, 0);
    contadorCarrinho.textContent = total;
    contadorCarrinho.hidden = total === 0;
}

function adicionarAoCarrinho(botao) {
    const itens = lerCarrinho();
    const nome = botao.closest('.produto').dataset.nome;
    const item = itens.find(function (produto) {
        return String(produto.id) === botao.dataset.id;
    });

    if (item) {
        item.quantity = Number(item.quantity) + 1;
    } else {
        itens.push({
            id: botao.dataset.id,
            name: nome,
            price: Number(botao.dataset.preco),
            quantity: 1,
            image: botao.dataset.imagem
        });
    }

    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    } catch (erro) {
        alert('Não foi possível salvar o carrinho neste navegador.');
        return;
    }

    atualizarContador();

    // aviso rápido no botão
    botao.textContent = 'Adicionado!';
    botao.classList.add('adicionado');
    setTimeout(function () {
        botao.textContent = '+ Carrinho';
        botao.classList.remove('adicionado');
    }, 1200);
}

document.querySelectorAll('.botao-carrinho').forEach(function (botao) {
    botao.addEventListener('click', function () {
        adicionarAoCarrinho(botao);
    });
});

atualizarContador();
