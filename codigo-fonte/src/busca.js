// sugestões da busca, usadas em todas as páginas (precisa do produtos.js)
(function () {
    const PAGINA_ITENS = 'Pag%20Itens.html';
    const LIMITE_SUGESTOES = 5;
    let contador = 0;

    // deixa o texto minusculo e sem acento
    function normalizar(texto) {
        return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }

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

    document.querySelectorAll('form').forEach(function (form) {
        if (!form.querySelector('input[name="busca"]')) return;

        const campo = form.querySelector('input[name="busca"]');
        form.classList.add('com-sugestoes');
        const lista = document.createElement('ul');
        lista.className = 'sugestoes';
        lista.id = 'sugestoes-' + (++contador);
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
})();
