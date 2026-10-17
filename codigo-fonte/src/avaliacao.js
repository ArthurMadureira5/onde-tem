/* Preenche a avaliação com o produto do pedido e guarda a avaliação no navegador. */
document.addEventListener("DOMContentLoaded", () => {
  const OT = window.OndeTem;
  const pedido = OT.obterPedido();
  const produtos = (pedido?.itens || []).map(i => {
    const p = OT.produtoPorId(i.id);
    return p ? { ...p, quantity: i.quantity } : null;
  }).filter(Boolean);

  const titulo = document.querySelector(".painel .subtitulo");
  if (titulo && produtos.length) {
    titulo.textContent = produtos.map(p => p.name).join(", ");
  }

  const form = document.querySelector(".painel form");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    const nota = form.querySelector('input[name="nota"]:checked')?.value;
    if (!nota) {
      alert("Selecione uma nota antes de concluir.");
      return;
    }

    const comentario = form.querySelector("#comentario")?.value.trim() || "";
    const avaliacoes = OT.ler(OT.CHAVES.avaliacao, []);
    avaliacoes.push({
      pedido: pedido?.codigo || null,
      produtos: produtos.map(p => p.id),
      nota: Number(nota),
      comentario,
      data: new Date().toISOString()
    });
    OT.salvar(OT.CHAVES.avaliacao, avaliacoes);
    location.href = "home-page.html";
  });
});