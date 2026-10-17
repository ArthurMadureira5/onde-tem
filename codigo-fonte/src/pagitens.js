        const gradeProdutos = document.querySelector('#gradeProdutos');
        const mensagem = document.querySelector('#mensagem');
        const campoBusca = document.querySelector('#campoBusca');
        const parametros = new URLSearchParams(window.location.search);

        let categoriaSelecionada = parametros.get('categoria') || 'Todas';

        function normalizar(texto) {
            return texto
                .toLocaleLowerCase('pt-BR')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .trim();
        }

        function formatarPreco(valor) {
            return Number(valor).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });
        }

        function correspondeFaixaPreco(produto) {
            const faixa = document.querySelector('input[name="preco"]:checked').value;

            if (faixa === '0-200') return produto.price <= 200;
            if (faixa === '200-500') return produto.price >= 200 && produto.price <= 500;
            if (faixa === '500-1000') return produto.price >= 500 && produto.price <= 1000;
            if (faixa === '1000+') return produto.price > 1000;

            return true;
        }

        function obterProdutosFiltrados() {
            const termo = normalizar(campoBusca.value);
            const avaliacaoMinima = Number(
                document.querySelector('input[name="avaliacao"]:checked').value
            );

            const lista = produtos.filter(produto => {
                const textoProduto = normalizar(
                    `${produto.name} ${produto.store} ${produto.category}`
                );

                const correspondeCategoria =
                    categoriaSelecionada === 'Todas' ||
                    produto.category === categoriaSelecionada;

                const correspondeBusca = textoProduto.includes(termo);
                const correspondeAvaliacao = produto.rating >= avaliacaoMinima;
                const correspondeFrete =
                    !document.querySelector('#filtroFrete').checked ||
                    produto.freeShipping;

                return correspondeCategoria &&
                    correspondeBusca &&
                    correspondeAvaliacao &&
                    correspondeFrete &&
                    correspondeFaixaPreco(produto);
            });

            const ordenacao = document.querySelector('#ordenacao').value;

            if (ordenacao === 'menor-preco') {
                lista.sort((a, b) => a.price - b.price);
            } else if (ordenacao === 'maior-preco') {
                lista.sort((a, b) => b.price - a.price);
            } else if (ordenacao === 'avaliacao') {
                lista.sort((a, b) => b.rating - a.rating);
            }

            return lista;
        }

        function adicionarAoCarrinho(produto) {
            try {
                const dadosSalvos = localStorage.getItem('ondeTemCarrinho');
                const carrinho = dadosSalvos ? JSON.parse(dadosSalvos) : [];
                if (!Array.isArray(carrinho)) throw new Error('Carrinho inválido.');

                const id = String(produto.id);
                const existente = carrinho.find(item => String(item.id) === id);
                if (existente) {
                    existente.quantity = Math.max(1, Math.floor(Number(existente.quantity) || 1)) + 1;
                    // Atualiza dados do produto caso a estrutura antiga estivesse incompleta.
                    existente.name = produto.name || existente.name;
                    existente.price = Number(produto.price ?? existente.price);
                    existente.image = produto.image || existente.image || '';
                } else {
                    carrinho.push({
                        id,
                        name: produto.name || 'Produto',
                        price: Number(produto.price) || 0,
                        quantity: 1,
                        image: produto.image || ''
                    });
                }

                localStorage.setItem('ondeTemCarrinho', JSON.stringify(carrinho));
                mensagem.textContent = `${produto.name} foi adicionado ao carrinho.`;
            } catch (erro) {
                console.error('Erro ao adicionar ao carrinho:', erro);
                mensagem.textContent = 'Não foi possível salvar o produto no carrinho neste navegador.';
            }
        }

        function criarProduto(produto) {
            const card = document.createElement('article');
            card.className = 'produto';

            const areaImagem = document.createElement('div');
            areaImagem.className = 'imagem-produto';

            if (produto.badge) {
                const selo = document.createElement('span');
                selo.className = 'selo';
                selo.textContent = produto.badge;
                areaImagem.appendChild(selo);
            }

            if (produto.freeShipping) {
                const frete = document.createElement('span');
                frete.className = 'frete';
                frete.textContent = 'Frete grátis';
                areaImagem.appendChild(frete);
            }

            const linkImagem = document.createElement('a');
            linkImagem.className = 'link-imagem-produto';
            linkImagem.href = `produto.html?id=${encodeURIComponent(produto.id)}`;
            linkImagem.setAttribute('aria-label', `Ver detalhes de ${produto.name}`);

            const imagem = document.createElement('img');
            imagem.className = 'foto-produto';
            imagem.src = produto.image;
            imagem.alt = produto.name;
            linkImagem.appendChild(imagem);
            areaImagem.appendChild(linkImagem);

            imagem.addEventListener('error', () => {
                imagem.hidden = true;
            }, { once: true });

            const favorito = document.createElement('button');
            favorito.type = 'button';
            favorito.className = 'favorito';
            favorito.setAttribute('aria-label', `Favoritar ${produto.name}`);
            favorito.setAttribute('aria-pressed', 'false');

            const iconeFavorito = document.createElement('img');
            iconeFavorito.src = 'img/Curtida-Vazia.png';
            iconeFavorito.alt = '';
            favorito.appendChild(iconeFavorito);

            favorito.addEventListener('click', () => {
                const marcado = favorito.getAttribute('aria-pressed') !== 'true';
                favorito.setAttribute('aria-pressed', String(marcado));
                iconeFavorito.src = marcado
                    ? 'img/Curtida-Preenchida.png'
                    : 'img/Curtida-Vazia.png';
                favorito.setAttribute(
                    'aria-label',
                    `${marcado ? 'Remover dos favoritos' : 'Favoritar'} ${produto.name}`
                );
            });

            areaImagem.appendChild(favorito);

            const detalhes = document.createElement('div');
            detalhes.className = 'detalhes-produto';

            const loja = document.createElement('p');
            loja.className = 'loja-produto';
            loja.textContent = produto.store;

            const nome = document.createElement('a');
            nome.className = 'nome-produto';
            nome.href = `produto.html?id=${encodeURIComponent(produto.id)}`;
            nome.textContent = produto.name;
            nome.setAttribute('aria-label', `Ver detalhes de ${produto.name}`);

            const avaliacao = document.createElement('p');
            avaliacao.className = 'avaliacao';

            const estrelas = document.createElement('span');
            estrelas.className = 'estrelas';
            estrelas.textContent = '★★★★★';

            const totalAvaliacoes = document.createTextNode(
                ` (${produto.reviews})`
            );

            avaliacao.append(estrelas, totalAvaliacoes);

            const preco = document.createElement('p');
            preco.className = 'preco-produto';
            preco.textContent = formatarPreco(produto.price);

            detalhes.append(loja, nome, avaliacao, preco);

            const botaoCarrinho = document.createElement('button');
            botaoCarrinho.type = 'button';
            botaoCarrinho.className = 'botao-carrinho';
            botaoCarrinho.textContent = '+ Carrinho';
            botaoCarrinho.addEventListener('click', () => {
                adicionarAoCarrinho(produto);
            });

            card.append(areaImagem, detalhes, botaoCarrinho);
            return card;
        }

        function renderizarProdutos() {
            gradeProdutos.replaceChildren();

            const lista = obterProdutosFiltrados();

            if (lista.length === 0) {
                const vazio = document.createElement('p');
                vazio.className = 'sem-resultados';
                vazio.textContent = 'Nenhum produto encontrado com esses filtros.';
                gradeProdutos.appendChild(vazio);
                return;
            }

            lista.forEach(produto => {
                gradeProdutos.appendChild(criarProduto(produto));
            });
        }

        document.querySelector('#filtroCategorias').addEventListener('click', evento => {
            const botao = evento.target.closest('[data-categoria]');

            if (!botao) {
                return;
            }

            categoriaSelecionada = botao.dataset.categoria;

            document.querySelectorAll('.categoria-filtro').forEach(categoria => {
                categoria.classList.toggle('ativa', categoria === botao);
            });

            renderizarProdutos();
        });

        document.querySelectorAll(
            'input[name="preco"], input[name="avaliacao"], #filtroFrete, #ordenacao'
        ).forEach(controle => {
            controle.addEventListener('change', renderizarProdutos);
        });

        campoBusca.addEventListener('input', renderizarProdutos);

        campoBusca.value = parametros.get('busca') || '';

        const categoriaInicial = document.querySelector(
            `.categoria-filtro[data-categoria="${CSS.escape(categoriaSelecionada)}"]`
        );

        if (categoriaInicial) {
            document.querySelectorAll('.categoria-filtro').forEach(categoria => {
                categoria.classList.toggle('ativa', categoria === categoriaInicial);
            });
        } else {
            categoriaSelecionada = 'Todas';
            document.querySelector('[data-categoria="Todas"]').classList.add('ativa');
        }

        renderizarProdutos();