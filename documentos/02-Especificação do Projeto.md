# Especificação do Projeto

## Perfis de Usuários

[Enumere e faça o detalhamento dos perfis de usuários. Utilize o modelo de tabela abaixo para sintetizá-los.]

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil 1: Comprador  </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Pessoa que deseja comprar o produto e está em dúvida de qual produto comprar </td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td> 
<ol>  


<li>Acesso rápido aos produtos que deseja</li>

<li>Saber quais lojas tem o seu produto</li> 

<li>Eficiência para escolher o produto</li>

<li>Comparação de valores</li>

<li>Realizar o pagamento do produto</li>

</ol>
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil 2: Avaliador  </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Pessoa que já comprou e deseja avaliar o produto.  </td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td> 
<ol>  


<li>Fazer comentário sobre o produto que já foi comprado</li>

<li>Avaliar os produtos e lojas após realizar uma compra </li> 

<li>Consultar avaliações de outros consumidores</li>

<li>Editar e excluir avaliações feitas</li>

</ol>
</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil 3: Vendedor   </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Pessoa ou empresa que anuncia e vende o produto para o comprador.   </td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td> 
<ol>  


<li>Vender o produto anunciado </li>

<li>Anunciar/Cadastrar o produto para vendas  </li> 

<li>Receber o pagamento feito pelo comprador </li>

<li>Gerenciar os pedidos realizados pelos compradores </li>

<li>Acompanhar os produtos anunciados.</li>

</ol>
</td>
</tr>
</tbody>
</table>

## Histórias de Usuários

[Apresente aqui as histórias de usuários que são relevantes para o projeto da solução.]

> **Link Útil**:
> - [Como escrever boas histórias de usuário](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)

[Utilize o modelo de tabela abaixo para apresentar as histórias de usuários.]

|EU COMO... `QUEM`   | QUERO/PRECISO ... `O QUE` |PARA ... `PORQUE`                 |
|--------------------|---------------------------|----------------------------------|
| Avaliador | Ajudar pessoas a comprar um produto que eu já comprei e testei a qualidade| Ajudar novos compradores a comprarem com mais segurança e confiabilidade|
| Comprador  | Quer comprar um produto |Para poder suprir sua necessidade |
|Avaliador  |Avaliar uma loja que eu já comprei |Ajudar os compradores a identificarem lojas confiáveis |
|Comprador   |Saber a qualidade de seu produto |Não quer comprar de baixa qualidade  |
|Comprador |Quer achar uma loja que venda o produto na qual ele deseja |Uma loja pode ter o produto mais caro e outra mais barata |
|Avaliador |Editar uma avaliação feita |Corrigir e/ou adicionar informações sobre o produto |
|Avaliador |Excluir uma avaliação feita |Para remover minha opinião que não desejo mais compartilhar |
|Comprador  |Pode perguntar ao avaliador informações sobre o produto  |Tirar suas dúvidas sobre o produto |
|Vendedor |Anunciar meus produtos na plataforma |Para que os compradores possam encontrar e comprar meus produtos |
|Vendedor |Informar o preço do produto que está à venda |Para que o comprador possa comparar os preços e ofertas para achar a melhor opção |
|Vendedor  |Receber o pagamento realizado pelo comprador  |Concluir a venda do produto anunciado  |
| Vendedor |Adicionar informações sobre o meu produto  | Apresentar aos compradores as características do item  |

## Requisitos do Projeto

[Com base nas Histórias de Usuários, enumere os requisitos da solução. Lembre-se que cada requisito deve corresponder a uma, e somente uma, característica alvo da solução. Além disso, certifique-se de que todos os aspectos capturados nas Histórias de Usuário foram cobertos.]

### Requisitos Funcionais

[Utilize o modelo de tabela abaixo para apresentar os requisitos funcionais]

|ID    | Descrição                | Prioridade |
|-------|---------------------------------|----|
| RF-01 |A aplicação deve permitir ao usuário cadastrar uma conta |ALTA | 
|RF- 02 | A aplicação deve permitir ao usuário realizar login em sua conta  |ALTA |
|RF- 03 |A aplicação deve permitir ao comprador pesquisar produtos |ALTA |
|RF- 04 |A aplicação deve permitir filtrar produtos  |ALTA |
|RF- 05 | A aplicação deve permitir visualizar as informações de um produto e as lojas que o comercializam.  |ALTA  |
|RF- 06 | A aplicação deve permitir comparar os preços de um produto em diferentes lojas |ALTA |
|  RF- 07   | A aplicação deve permitir consultar avaliações de produtos e lojas  | MÉDIA |
|RF- 08 |A aplicação deve permitir ao avaliador cadastrar, editar e excluir avaliações | ALTA |
|RF- 09 |A aplicação deve permitir ao comprador enviar perguntas sobre um produto |MÉDIA |
|  RF- 10   | A aplicação deve permitir ao vendedor cadastrar, editar e excluir produtos anunciados |ALTA  |
|RF- 11 |A aplicação deve permitir ao vendedor informar preços dos produtos |ALTA |
|RF- 12 |A aplicação deve permitir ao vendedor visualizar e gerenciar pedidos realizados pelos compradores |ALTA  |
|RF-13 |A aplicação deve permitir ao usuário visualizar as informações cadastradas em seu perfil  | MÉDIA  |

**Prioridade: Alta / Média / Baixa. 

### Requisitos não Funcionais

[Utilize o modelo de tabela abaixo para apresentar os requisitos não-funcionais]

|ID      | Descrição               |Prioridade |
|--------|-------------------------|----|
| RNF- 01 |A aplicação deve ser publicada em um ambiente acessível publicamente pela Internet |ALTA | 
|RNF- 02 |A aplicação deve ser responsiva, permitindo sua utilização adequada em computadores, tablets e smartphones |ALTA  | 
|RNF- 03  |A aplicação deve apresentar bom nível de contraste entre textos, botões e demais elementos da interface |MÉDIA | 
|RNF- 04 |A aplicação deve ser compatível com os principais navegadores do mercado, incluindo Google Chrome, Mozilla Firefox e Microsoft Edge  |ALTA  | 
|RNF- 05  |A aplicação deve apresentar uma interface simples e intuitiva, facilitando a utilização por usuários com diferentes níveis de familiaridade com tecnologia |ALTA | 
|RNF- 06  |A aplicação deve apresentar tempo de carregamento adequado para as principais páginas e funcionalidades  |MÉDIA | 
|RNF- 07 |A aplicação deve utilizar linguagem clara e objetiva nas informações apresentadas aos usuários  |MÉDIA  | 

**Prioridade: Alta / Média / Baixa. 

