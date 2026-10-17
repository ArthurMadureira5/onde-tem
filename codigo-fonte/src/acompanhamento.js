/* Mostra o pedido salvo e permite avançar o status demonstrativo. */
document.addEventListener("DOMContentLoaded", () => {
  const OT = window.OndeTem;
  let pedido = OT.obterPedido();
  if (!pedido) {
    const itens = OT.obterCarrinho();
    if (itens.length) {
      pedido = {
        codigo: `OT-${Date.now().toString().slice(-8)}`,
        itens: itens.map(i => ({ id: i.id, quantity: i.quantity })),
        total: OT.subtotal(itens),
        formaPagamento: "Não selecionada",
        status: "preparado"
      };
      OT.salvarPedido(pedido);
    }
  }
  if (!pedido) return;

  const produtosPedido = (pedido.itens || []).map(i => {
    const p = OT.produtoPorId(i.id);
    return p ? { ...p, quantity: i.quantity } : null;
  }).filter(Boolean);

  const textoProdutos = produtosPedido.map(i => `${i.name} (x${i.quantity})`).join(", ");
  const substituir = (seletor, texto) => {
    const el = document.querySelector(seletor);
    if (el) el.textContent = texto;
  };

  substituir(".subtitulo", `Pedido #${pedido.codigo}`);
  const detalhes = document.querySelector(".detalhes-pedido");
  if (detalhes) {
    const caixas = detalhes.querySelectorAll(".detalhe strong");
    if (caixas[0]) caixas[0].textContent = textoProdutos || "Nenhum produto";
    if (caixas[1]) caixas[1].textContent = OT.dinheiro(pedido.total);
    if (caixas[2]) caixas[2].textContent = pedido.formaPagamento || "Não informada";
    if (caixas[3]) caixas[3].textContent = "Consulte a loja para prazo de entrega";
  }

  const etapas = [...document.querySelectorAll(".timeline .etapa")];
  const statusIndex = { preparado: 0, rota: 1, entregue: 2 };
  const atual = statusIndex[pedido.status] ?? 0;
  etapas.forEach((etapa, index) => {
    etapa.classList.toggle("ativa", index <= atual);
    const p = etapa.querySelector("p");
    if (p) p.textContent = index < atual ? "Concluído" :
      index === atual ? "Etapa atual" : "Próxima etapa";
  });

  const etiqueta = document.querySelector(".etiqueta");
  if (etiqueta) etiqueta.textContent = ["Está sendo preparado", "Em rota", "Entregue"][atual];

  const acoes = document.querySelector(".modal-acoes");
  if (acoes) {
    const linkAvaliar = acoes.querySelector('a[href="avaliacao.html"]');
    if (linkAvaliar) {
      if (pedido.status !== "entregue") {
        linkAvaliar.textContent = "Marcar como entregue";
        linkAvaliar.href = "#";
        linkAvaliar.addEventListener("click", event => {
          event.preventDefault();
          pedido.status = pedido.status === "preparado" ? "rota" : "entregue";
          OT.salvarPedido(pedido);
          if (pedido.status === "entregue") {
            linkAvaliar.textContent = "Avaliar produto";
            linkAvaliar.href = "avaliacao.html";
            location.reload();
          } else {
            location.reload();
          }
        });
      } else {
        linkAvaliar.textContent = "Avaliar produto";
      }
    }
  }
});