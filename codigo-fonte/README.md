# Onde Tem: código-fonte

Aplicação web front-end (HTML, CSS e JavaScript) para avaliação de produtos e comparação de lojas, desenvolvida no curso de Análise e Desenvolvimento de Sistemas da PUC Minas (2º semestre/2026).

## Acesso

Site publicado (GitHub Pages): <https://icei-puc-minas-pmv-ads.github.io/pmv-ads-2026-2-t9-g2-avaliacao-de-produtos/codigo-fonte/src/home-page.html>

## Instruções de utilização

### Instalação do site

O site é um projeto **estático**: não exige back-end, banco de dados nem instalação de dependências. Os dados (usuários, carrinho, pedidos, avaliações e produtos do vendedor) são guardados no `localStorage` do navegador.

**Executar localmente**

1. Clone o repositório ou baixe o código:
   ```bash
   git clone https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-t9-g2-avaliacao-de-produtos.git
   ```
2. Abra `codigo-fonte/src/home-page.html` diretamente no navegador, ou, de preferência, sirva a pasta `src` com um servidor local:
   ```bash
   cd pmv-ads-2026-2-t9-g2-avaliacao-de-produtos/codigo-fonte/src
   python -m http.server 8000
   ```
   Depois acesse <http://localhost:8000/home-page.html>.

**Publicar**

Qualquer servidor de arquivos estáticos serve (GitHub Pages, Vercel, Netlify, Render, Surge.sh etc.). Neste projeto a publicação é feita pelo GitHub Pages, e a página de entrada é `codigo-fonte/src/home-page.html`.

### Navegadores suportados

Google Chrome, Mozilla Firefox e Microsoft Edge em versões recentes (RNF-04).

## Tecnologias

- HTML5 e CSS3 (Flexbox, Grid, variáveis CSS e *media queries*)
- JavaScript (ES6+), sem frameworks ou bibliotecas
- `localStorage` para persistência no navegador
- Fontes Outfit e Manrope (Google Fonts)

## Estrutura de pastas

```
codigo-fonte/
├── README.md
└── src/
    ├── *.html              Páginas da aplicação
    ├── *.css               Estilos
    ├── *.js                Scripts e dados
    ├── assets-login/       Logos usadas nas telas de login e cadastro
    └── img/
        ├── produtos/       Fotos de produtos
        ├── lojas/          Logotipos das lojas parceiras
        └── *.svg / *.png   Ícones, logos e imagens da vitrine
```

Todos os arquivos ficam diretamente em `src`, organizados por tela (cada página tem o seu HTML e, quando necessário, o seu CSS e JS).

## Páginas e arquivos

| Tela | HTML | JavaScript | CSS |
|------|------|------------|-----|
| Página inicial e vitrine | `home-page.html` | `home-page.js`, `busca.js`, `produtos.js` | `home-page.css`, `busca.css` |
| Catálogo de itens (filtros) | `Pag Itens.html` | `pagitens.js`, `busca.js`, `produtos.js` | `busca.css` |
| Produto | `produto.html` | `produto.js`, `dados.js`, `produtos.js`, `avaliacoes-dados.js` | `style.css` |
| Avaliações do produto | `avaliacoes.html` | `avaliacoes.js`, `avaliacoes-dados.js` | `avaliacoes.css`, `style.css` |
| Avaliar produto | `avaliacao.html` | `avaliacao.js`, `dados.js` | `style.css` |
| Login | `login.html` | `login-cadastro.js` | `login-cadastro.css` |
| Cadastro | `cadastro.html` | `login-cadastro.js` | `login-cadastro.css` |
| Carrinho | `Carrinho.html` | `carrinho.js`, `dados.js` | `busca.css` |
| Pagamento | `pagamento.html` | `pagamento.js`, `dados.js` | `style.css` |
| Acompanhamento do pedido | `acompanhamento.html` | `acompanhamento.js`, `dados.js` | `style.css`, `home-page.css` |
| Painel do vendedor | `vendedor.html` | `vendedor.js`, `dados.js`, `produtos.js` | `vendedor.css`, `style.css`, `home-page.css` |

Arquivos compartilhados por todas as telas: `tema-escuro.css` e `tema-escuro.js` (tema claro/escuro).

## Dados no navegador (`localStorage`)

| Chave | Conteúdo |
|-------|----------|
| `ondeTemUsuarios` | Usuários cadastrados |
| `ondeTemUsuarioLogado` | Usuário logado (nome e e-mail) |
| `ondeTemCarrinho` | Itens do carrinho |
| `ondeTemProdutoSelecionado` | Último produto selecionado |
| `ondeTemPedidoAtual` | Pedido em andamento |
| `ondeTemPedidos` | Histórico de pedidos (exibido ao vendedor) |
| `ondeTemProdutosVendedor` | Produtos anunciados pelo vendedor |
| `ondeTemAvaliacoes` | Avaliações feitas pelos clientes |
| `ondeTemVotosAvaliacoes` | Votos de "avaliação útil" |
| `temaEscuro` | Preferência de tema (`sim` ou `nao`) |

Para voltar ao estado inicial, limpe os dados do site nas configurações do navegador (ou execute `localStorage.clear()` no console).

A descrição detalhada de cada funcionalidade está em [Programação de Funcionalidades](../documentos/06-Programação%20de%20Funcionalidades.md).

## Funcionalidades

- Cadastro e login de usuários
- Busca com sugestões e filtros (categoria, preço, avaliação mínima, frete grátis e ordenação)
- Página do produto com informações, preço e avaliações
- Avaliações com nota, comentário, selo de compra verificada e votos de utilidade
- Carrinho, pagamento (simulado) e acompanhamento de pedido
- Painel do vendedor: anunciar, editar e excluir produtos, e gerenciar pedidos
- Tema claro/escuro

## Limitações conhecidas

- Não há back-end: os dados ficam somente no navegador de cada usuário, e o vendedor só enxerga pedidos feitos no mesmo navegador.
- As senhas são armazenadas sem criptografia no `localStorage`; a solução serve apenas para fins acadêmicos.
- O pagamento é simulado e não há integração com meios de pagamento.
- Ainda não implementados: recuperação de senha, comparação de preços entre várias lojas (RF-06), perguntas sobre produtos (RF-09), exclusão de avaliações (RF-08) e perfil do usuário (RF-13).

## Histórico de versões

### [1.0.0] - 29/11/2026 (versão atual)
#### Adicionado/Atualizado
- Páginas: home, catálogo de itens, produto, avaliações, avaliar produto, login, cadastro, carrinho, pagamento, acompanhamento de pedido e painel do vendedor
- Busca com sugestões, filtros e tema claro/escuro
- Persistência de dados no `localStorage`
- Documentação completa (template padrão, programação de funcionalidades, referências e README)

### [0.3.0] - 15/11/2026
#### Adicionado/Atualizado
- Entrega da Etapa 3 

### [0.2.0] - 18/10/2026
#### Adicionado/Atualizado
- Entrega da Etapa 2

### [0.1.0] - 20/09/2026
#### Adicionado/Atualizado
- Entrega da Etapa 1 
