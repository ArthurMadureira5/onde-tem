# Programação de Funcionalidades

Implementação da aplicação descritas por meio dos requisitos codificados.

### Cadastro de usuário

![Tela de cadastro](img/login_2.jpeg)

#### Requisito atendido

RF-01: A aplicação deve permitir ao usuário cadastrar uma conta.

#### Artefatos da funcionalidade

cadastro.html, login-cadastro.css, login-cadastro.js

#### Estrutura de Dados

Lista de usuários no `localStorage` (chave `ondeTemUsuarios`):

```json
[{ "name": "Maria Silva", "email": "maria@email.com", "password": "senha123" }]
```

#### Instruções de acesso

Na página inicial, clique em **Entrar** e depois em **Criar conta** (`cadastro.html`).

#### Responsável

Narayane Ferreira

---

### Login

![Tela de login](img/login_2.jpeg)

#### Requisito atendido

RF-02: A aplicação deve permitir ao usuário realizar login em sua conta.

#### Artefatos da funcionalidade

login.html, login-cadastro.css, login-cadastro.js

#### Estrutura de Dados

Usuário logado no `localStorage` (chave `ondeTemUsuarioLogado`):

```json
{ "name": "Maria Silva", "email": "maria@email.com" }
```

#### Instruções de acesso

Na página inicial, clique em **Entrar** (`login.html`).

#### Responsável

Narayane Ferreira

---

### Pesquisa de produtos

![Tela inicial](img/Tela%20inial.png)

#### Requisito atendido

RF-03: A aplicação deve permitir ao comprador pesquisar produtos.

#### Artefatos da funcionalidade

home-page.html, home-page.css, home-page.js, busca.css, busca.js, produtos.js

#### Estrutura de Dados

Lista `produtos` em `produtos.js`:

```js
{ id: 'nike-dunk-low', name: 'Nike Youth Dunk Low Retro', price: 769.50, image: 'img/Tenis.png',
  store: 'Nike', category: 'Esportes', rating: 4.8, reviews: 241, badge: '10% OFF', freeShipping: true }
```

#### Instruções de acesso

Na página inicial (`home-page.html`), digite na barra de busca.

#### Responsável

Arthur Penido

---

### Filtro de produtos

![Tela de catálogo de itens](img/Itens.png)

#### Requisito atendido

RF-04: A aplicação deve permitir filtrar produtos.

#### Artefatos da funcionalidade

Pag Itens.html, pagitens.js, produtos.js

#### Estrutura de Dados

Utiliza a lista `produtos` (`produtos.js`). Filtros: categoria, faixa de preço, avaliação mínima, frete grátis e ordenação.

#### Instruções de acesso

Acesse `Pag Itens.html` pelo menu da página inicial ou pela busca.

#### Responsável

Arthur Penido

---

### Informações do produto

![Tela do item](img/Pag%20item.png)

#### Requisito atendido

RF-05: A aplicação deve permitir visualizar as informações de um produto e as lojas que o comercializam.

#### Artefatos da funcionalidade

produto.html, produto.js, dados.js

#### Estrutura de Dados

Objeto `produtos` em `dados.js`, indexado pelo id do produto:

```js
{ id: "iphone-11-pro", name: "iPhone 11 Pro", category: "Celulares", oldPrice: 1299.00, price: 899.90,
  rating: 4.8, reviews: 126, image: "img/produtos/iphone-11-pro.png", description: "...", details: ["..."] }
```

#### Instruções de acesso

Clique em um produto na página inicial ou no catálogo (`produto.html?id=<id-do-produto>`).

#### Responsável

José Sousa

---

### Comparação de preços

![Tela do item](img/Pag%20item.png)

#### Requisito atendido

RF-06: A aplicação deve permitir comparar os preços de um produto em diferentes lojas.

#### Artefatos da funcionalidade

produto.html, produto.js, dados.js

#### Estrutura de Dados

Campos `price`, `oldPrice` e `store` dos produtos.

#### Instruções de acesso

Acesse a página de um produto (`produto.html?id=<id-do-produto>`).

#### Responsável

José Sousa

---

### Consulta de avaliações

![Tela de avaliações](img/Avaliaçoes.png)

#### Requisito atendido

RF-07: A aplicação deve permitir consultar avaliações de produtos e lojas.

#### Artefatos da funcionalidade

avaliacoes.html, avaliacoes.css, avaliacoes.js, avaliacoes-dados.js

#### Estrutura de Dados

Avaliações iniciais em `avaliacoes-dados.js`, somadas às avaliações dos clientes (`ondeTemAvaliacoes`). Votos de "avaliação útil" na chave `ondeTemVotosAvaliacoes`.

#### Instruções de acesso

Acesse `avaliacoes.html?id=<id-do-produto>` pelo link de avaliações da página do produto.

#### Responsável

Sara Silva

---

### Cadastro e edição de avaliações

![Tela de avaliação](img/avaliacao_2.jpeg)

#### Requisito atendido

RF-08: A aplicação deve permitir ao avaliador cadastrar, editar e excluir avaliações.

#### Artefatos da funcionalidade

avaliacao.html, avaliacao.js, dados.js

#### Estrutura de Dados

Lista no `localStorage` (chave `ondeTemAvaliacoes`):

```json
{ "id": "cliente-OT-12345678-iphone-11-pro", "pedido": "OT-12345678", "produtos": ["iphone-11-pro"],
  "nota": 5, "nome": "Maria", "titulo": "Excelente", "comentario": "...", "verificada": true,
  "data": "2026-11-20T14:00:00.000Z" }
```

#### Instruções de acesso

Após a entrega do pedido, na tela de acompanhamento clique em **Avaliar produto** (`avaliacao.html`).

#### Responsável

Sara Silva

---

### Perguntas sobre o produto

#### Requisito atendido

RF-09: A aplicação deve permitir ao comprador enviar perguntas sobre um produto.

#### Artefatos da funcionalidade

Página de detalhes do produto, seção de perguntas e respostas e campo para envio de perguntas.

#### Estrutura de Dados

Armazenamento das perguntas vinculadas ao produto e ao usuário responsável pelo envio, incluindo conteúdo e data de publicação.

#### Instruções de acesso

1. Acessar a aplicação.
2. Pesquisar e selecionar um produto.
3. Acessar a página de detalhes do produto.
4. Localizar a seção de perguntas e respostas.
5. Digitar a pergunta e clicar em enviar.

#### Responsável

José Sousa
---

### Cadastro, edição e exclusão de produtos

![Tela do vendedor](img/Tela%20inial.png)

#### Requisito atendido

RF-10: A aplicação deve permitir ao vendedor cadastrar, editar e excluir produtos anunciados.

#### Artefatos da funcionalidade

vendedor.html, vendedor.css, vendedor.js, dados.js, produtos.js

#### Estrutura de Dados

Lista no `localStorage` (chave `ondeTemProdutosVendedor`), com a mesma estrutura de `produtos.js`.

#### Instruções de acesso

Clique em **Vendedor** no cabeçalho (`vendedor.html`).

#### Responsável

Arthur Penido

---

### Preço dos produtos

![Tela do vendedor](img/Tela%20inial.png)

#### Requisito atendido

RF-11: A aplicação deve permitir ao vendedor informar preços dos produtos.

#### Artefatos da funcionalidade

vendedor.html, vendedor.js

#### Estrutura de Dados

Campos `price` e `oldPrice` do produto em `ondeTemProdutosVendedor`. O selo de desconto (`badge`) é calculado a partir dos dois.

#### Instruções de acesso

Em `vendedor.html`, preencha os campos de preço ao anunciar ou editar um produto.

#### Responsável

José Sousa

---

### Gerenciamento de pedidos

![Tela do vendedor](img/Tela%20inial.png)

#### Requisito atendido

RF-12: A aplicação deve permitir ao vendedor visualizar e gerenciar pedidos realizados pelos compradores.

#### Artefatos da funcionalidade

vendedor.html, vendedor.js, dados.js

#### Estrutura de Dados

Lista no `localStorage` (chave `ondeTemPedidos`):

```json
{ "codigo": "OT-12345678", "itens": [{ "id": "nike-dunk-low", "quantity": 1 }], "total": 769.5,
  "formaPagamento": "PIX", "status": "preparado", "criadoEm": "2026-11-20T14:00:00.000Z" }
```

#### Instruções de acesso

Em `vendedor.html`, na lista de pedidos, altere o status de cada pedido.

#### Responsável

Arthur Penido

---

> **Links Úteis**:
> - [Trabalhando com HTML5 Local Storage e JSON](https://www.devmedia.com.br/trabalhando-com-html5-local-storage-e-json/29045)
> - [JSON Tutorial](https://www.w3resource.com/JSON)
> - [JSON - Introduction (W3Schools)](https://www.w3schools.com/js/js_json_intro.asp)
> - [JSON Tutorial (TutorialsPoint)](https://www.tutorialspoint.com/json/index.htm)
