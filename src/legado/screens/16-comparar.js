const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/comparar",
  numero: 16,
  titulo: "Comparar restaurantes",
  aba: "favoritos",

  render() {
    const ui = SABORE.ui, est = SABORE.estado;
    const ids = est.get("comparar");
    // candidatos: favoritos + os que já estão na comparação
    const candidatos = [...new Set(est.get("favoritos").concat(ids))].map(SABORE.dados.porId).filter(Boolean);
    const escolhidos = ids.map(SABORE.dados.porId).filter(Boolean);
    const sn = v => v ? "✓ Sim" : "✕ Não";

    const linhas = [
      ["Nota", r => `${ui.fmtNota(r.nota)} de 5`],
      ["Preço", r => SABORE.FAIXAS_PRECO[r.preco - 1].descricao],
      ["Distância", r => ui.fmtKm(r.distanciaKm)],
      ["Agora", r => SABORE.dados.estaAberto(r) ? "Aberto" : "Fechado"],
      ["Entrada acessível", r => sn(r.acessibilidade.entrada)],
      ["Banheiro adaptado", r => sn(r.acessibilidade.banheiro)]
    ];

    return `
      ${ui.topo("Comparar", "#/favoritos")}
      <div class="tela">
        ${candidatos.length < 2 ? ui.vazio("Escolha pelo menos 2 restaurantes",
            "Favorite restaurantes ou use o botão Comparar na página de cada um.",
            '<a class="btn btn-primario" href="#/busca">Buscar restaurantes</a>') : `
        <fieldset class="grupo">
          <legend>Escolha até 3 para comparar</legend>
          <div class="chips">${candidatos.map(r => ui.opcao("checkbox", "comp", r.id, ui.esc(r.nome), ids.includes(r.id))).join("")}</div>
        </fieldset>

        ${escolhidos.length >= 2 ? `
        <div class="tabela-rolagem" role="region" aria-label="Tabela de comparação" tabindex="0">
          <table class="tabela-comp">
            <caption class="sr-only">Comparação entre ${escolhidos.map(r => r.nome).join(", ")}</caption>
            <thead><tr><td></td>${escolhidos.map(r => `<th scope="col"><a href="#/restaurante/${r.id}">${ui.esc(r.nome)}</a></th>`).join("")}</tr></thead>
            <tbody>${linhas.map(([rot, fn]) => `<tr><th scope="row">${rot}</th>${escolhidos.map(r => `<td>${fn(r)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>` : `<p class="aviso-info">Marque mais ${2 - escolhidos.length} para ver a comparação.</p>`}`}
      </div>`;
  },

  mount(params, query, raiz) {
    raiz.querySelectorAll('input[name="comp"]').forEach(i => i.addEventListener("change", () => {
      const marcados = [...raiz.querySelectorAll('input[name="comp"]:checked')].map(x => Number(x.value));
      if (marcados.length > 3) { i.checked = false; SABORE.router.anunciar("Máximo de 3 restaurantes"); return; }
      SABORE.estado.set("comparar", marcados);
      SABORE.router.recarregar();
    }));
  }
});
