// elementos da pagina
const formsBusca = document.querySelectorAll('.busca-topo, .busca-destaque');
const camposBusca = document.querySelectorAll('input[name="busca"]');
const grupos = document.querySelectorAll('.grupo');
const semResultado = document.querySelector('.sem-resultado');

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

    // ao enviar, o formulário abre o catálogo de itens com a busca (?busca=...)
    form.addEventListener('submit', function () {
        campo.value = campo.value.trim();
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

// sugestões da busca (usa a lista de produtos.js)
const PAGINA_ITENS = 'Pag%20Itens.html';
const LIMITE_SUGESTOES = 5;

function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function buscarProdutos(termo) {
    const busca = normalizar(termo);
    if (busca === '') return [];

    return produtos.filter(function (produto) {
        const texto = normalizar(produto.name + ' ' + produto.store + ' ' + produto.category);
        return texto.includes(busca);
    }).slice(0, LIMITE_SUGESTOES);
}

formsBusca.forEach(function (form) {
    const campo = form.querySelector('input[name="busca"]');
    const lista = document.createElement('ul');
    lista.className = 'sugestoes';
    lista.id = 'sugestoes-' + form.className.split(' ')[0];
    lista.hidden = true;
    form.appendChild(lista);

    campo.setAttribute('autocomplete', 'off');
    campo.setAttribute('aria-controls', lista.id);
    campo.setAttribute('aria-autocomplete', 'list');

    let selecionada = -1;

    function fechar() {
        lista.hidden = true;
        selecionada = -1;
    }

    function marcar(indice) {
        const itens = lista.querySelectorAll('a');
        itens.forEach(function (item, i) {
            item.classList.toggle('ativa', i === indice);
        });
        selecionada = indice;
    }

    function mostrarSugestoes() {
        const encontrados = buscarProdutos(campo.value);
        lista.replaceChildren();
        selecionada = -1;

        if (campo.value.trim() === '') {
            fechar();
            return;
        }

        if (encontrados.length === 0) {
            const vazio = document.createElement('li');
            vazio.className = 'sugestao-vazia';
            vazio.textContent = 'Nenhum produto encontrado';
            lista.appendChild(vazio);
        }

        encontrados.forEach(function (produto) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = PAGINA_ITENS + '?busca=' + encodeURIComponent(produto.name);

            const foto = document.createElement('img');
            foto.src = produto.image;
            foto.alt = '';

            const info = document.createElement('span');
            info.className = 'sugestao-info';

            const nome = document.createElement('strong');
            nome.textContent = produto.name;

            const loja = document.createElement('small');
            loja.textContent = produto.store + ' · ' + produto.category;

            const preco = document.createElement('span');
            preco.className = 'sugestao-preco';
            preco.textContent = formatarPreco(produto.price);

            info.append(nome, loja);
            link.append(foto, info, preco);
            item.appendChild(link);
            lista.appendChild(item);
        });

        // atalho para ver todos os resultados na página de itens
        if (encontrados.length === 0) {
            lista.hidden = false;
            return;
        }

        const todos = document.createElement('li');
        const linkTodos = document.createElement('a');
        linkTodos.className = 'sugestao-todos';
        linkTodos.href = PAGINA_ITENS + '?busca=' + encodeURIComponent(campo.value.trim());
        linkTodos.textContent = 'Ver todos os resultados para "' + campo.value.trim() + '"';
        todos.appendChild(linkTodos);
        lista.appendChild(todos);

        lista.hidden = false;
    }

    campo.addEventListener('input', mostrarSugestoes);
    campo.addEventListener('focus', mostrarSugestoes);

    // setas para navegar, enter para abrir, esc para fechar
    campo.addEventListener('keydown', function (evento) {
        const itens = lista.querySelectorAll('a');
        if (lista.hidden || itens.length === 0) return;

        if (evento.key === 'ArrowDown') {
            evento.preventDefault();
            marcar((selecionada + 1) % itens.length);
        } else if (evento.key === 'ArrowUp') {
            evento.preventDefault();
            marcar((selecionada - 1 + itens.length) % itens.length);
        } else if (evento.key === 'Enter' && selecionada >= 0) {
            evento.preventDefault();
            window.location.href = itens[selecionada].href;
        } else if (evento.key === 'Escape') {
            fechar();
        }
    });

    // fecha ao clicar fora
    document.addEventListener('click', function (evento) {
        if (!form.contains(evento.target)) fechar();
    });
});
