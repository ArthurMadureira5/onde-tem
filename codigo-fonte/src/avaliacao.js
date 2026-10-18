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

  // só pode avaliar quem tem um pedido entregue
  const status = document.getElementById("status-pedido");
  const entregue = pedido?.status === "entregue";
  if (!pedido || !produtos.length) {
    status.innerHTML = 'Você ainda não tem um pedido para avaliar. <a href="Pag%20Itens.html">Ver produtos</a>';
    form.querySelectorAll("input, textarea, button").forEach(campo => campo.disabled = true);
    return;
  }
  if (!entregue) {
    status.innerHTML = 'Seu pedido ainda não foi entregue. Você poderá avaliar assim que receber o produto. <a href="acompanhamento.html">Acompanhar pedido</a>';
    form.querySelectorAll("input, textarea, button").forEach(campo => campo.disabled = true);
    return;
  }

  // se já avaliou este pedido, preenche o formulário para editar
  const avaliacoes = OT.ler(OT.CHAVES.avaliacao, []);
  const anterior = avaliacoes.find(a => a.pedido === pedido.codigo);
  if (anterior) {
    const nota = form.querySelector(`input[name="nota"][value="${anterior.nota}"]`);
    if (nota) nota.checked = true;
    form.querySelector("#nome-cliente").value = anterior.nome || "";
    form.querySelector("#titulo-avaliacao").value = anterior.titulo || "";
    form.querySelector("#comentario").value = anterior.comentario || "";
    status.textContent = "Você já avaliou este pedido. Pode alterar sua avaliação abaixo.";
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const nota = form.querySelector('input[name="nota"]:checked')?.value;
    if (!nota) {
      alert("Selecione uma nota antes de concluir.");
      return;
    }

    const avaliacao = {
      id: `cliente-${pedido.codigo}`,
      pedido: pedido.codigo,
      produtos: produtos.map(p => p.id),
      nota: Number(nota),
      nome: form.querySelector("#nome-cliente").value.trim() || "Cliente Onde Tem",
      titulo: form.querySelector("#titulo-avaliacao").value.trim(),
      comentario: form.querySelector("#comentario")?.value.trim() || "",
      // o pedido foi entregue, então a compra é verificada
      verificada: entregue,
      data: new Date().toISOString()
    };

    const outras = avaliacoes.filter(a => a.pedido !== pedido.codigo);
    OT.salvar(OT.CHAVES.avaliacao, [...outras, avaliacao]);

    // mostra a avaliação publicada na lista do produto
    location.href = `avaliacoes.html?id=${encodeURIComponent(produtos[0].id)}&nova=1`;
  });
});
