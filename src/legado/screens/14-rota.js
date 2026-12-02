const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/restaurante/:id/rota",
  numero: 14,
  titulo: "Como chegar",

  render(params) {
    const ui = SABORE.ui, r = SABORE.dados.porId(params.id);
    if (!r) return ui.naoEncontrado();
    const tempos = {
      ape:    { rotulo: "A pé",   min: r.tempoAPeMin },
      carro:  { rotulo: "Carro",  min: Math.max(3, Math.round(r.distanciaKm * 4)) },
      onibus: { rotulo: "Ônibus", min: Math.max(6, Math.round(r.distanciaKm * 7)) }
    };
    const destino = encodeURIComponent(r.nome + ", " + r.endereco);
    return `
      ${ui.topo("Como chegar")}
      <div class="rota-mapa" role="img" aria-label="Mapa ilustrativo do trajeto até ${ui.esc(r.nome)}">
        <svg viewBox="0 0 320 160" aria-hidden="true">
          <path d="M40 120 C 100 120, 120 60, 180 60 S 260 40, 280 40" fill="none" stroke="#1a56b8" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>
          <circle cx="40" cy="120" r="9" fill="#1a56b8"/><circle cx="40" cy="120" r="4" fill="#fff"/>
          <path d="M280 22c-8 0-13 6-13 13 0 10 13 21 13 21s13-11 13-21c0-7-5-13-13-13z" fill="#b42318"/>
        </svg>
        <span class="rota-mapa__origem">Você</span><span class="rota-mapa__destino">${ui.esc(r.nome)}</span>
      </div>
      <div class="tela">
        <h2>${ui.esc(r.nome)}</h2>
        <p class="meta">${ui.esc(r.endereco)} · ${ui.fmtKm(r.distanciaKm)}</p>

        <fieldset class="grupo">
          <legend>Como você vai?</legend>
          <div class="chips">${Object.entries(tempos).map(([k, t], i) => ui.opcao("radio", "modo", k, `${t.rotulo} · ${t.min} min`, i === 0)).join("")}</div>
        </fieldset>
        <p class="contagem" id="tempo" role="status">Tempo estimado: <strong>${tempos.ape.min} min a pé</strong></p>

        <h3>Trajeto</h3>
        <ol class="passos-rota">
          <li>Siga pela rua principal em direção ao ${r.endereco.split("—")[1] ? r.endereco.split("—")[1].trim() : "centro"}.</li>
          <li>Vire na ${ui.esc(r.endereco.split(",")[0])}.</li>
          <li>O ${ui.esc(r.nome)} estará à sua ${r.id % 2 ? "direita" : "esquerda"}.</li>
        </ol>

        <a class="btn btn-primario btn-bloco" href="https://www.google.com/maps/dir/?api=1&destination=${destino}" target="_blank" rel="noopener">
          Abrir no Google Maps <span class="sr-only">(abre em nova aba)</span></a>
        <a class="btn btn-secundario btn-bloco secao--pouca" href="#/restaurante/${r.id}/feedback">Já fui — avaliar a visita</a>
      </div>`;
  },

  mount(params, query, raiz) {
    const r = SABORE.dados.porId(params.id);
    if (!r) return;
    raiz.querySelectorAll('input[name="modo"]').forEach(i => i.addEventListener("change", () => {
      const texto = i.parentElement.textContent.trim().split(" · ");
      raiz.querySelector("#tempo").innerHTML = `Tempo estimado: <strong>${texto[1]} ${texto[0].toLowerCase() === "a pé" ? "a pé" : "de " + texto[0].toLowerCase()}</strong>`;
    }));
  }
});
