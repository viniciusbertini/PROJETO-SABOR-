const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/restaurante/:id/escolha",
  numero: 17,
  titulo: "Escolha confirmada",

  render(params) {
    const ui = SABORE.ui, r = SABORE.dados.porId(params.id);
    if (!r) return ui.naoEncontrado();
    SABORE.estado.set("escolhido", r.id);
    const aberto = SABORE.dados.estaAberto(r);
    return `
      ${ui.topo("Sua escolha")}
      <div class="tela">
        <div class="confirmacao">
          <span class="confirmacao__check" aria-hidden="true">✓</span>
          <p>Você escolheu</p>
          <h2>${ui.esc(r.nome)}</h2>
        </div>
        <dl class="info-lista">
          <div><dt>${ui.icone("pin")} Endereço</dt><dd>${ui.esc(r.endereco)}</dd></div>
          <div><dt>${ui.icone("relogio")} Horário hoje</dt><dd>${r.abre} às ${r.fecha} · ${ui.statusAberto(r)}</dd></div>
          <div><dt>Distância</dt><dd>${ui.fmtKm(r.distanciaKm)} · cerca de ${r.tempoAPeMin} min a pé</dd></div>
        </dl>
        ${aberto ? "" : `<p class="aviso-info">Atenção: este restaurante está fechado agora. Abre às ${r.abre}.</p>`}
        <a class="btn btn-primario btn-bloco" href="#/restaurante/${r.id}/rota">Ver como chegar</a>
        <a class="btn btn-secundario btn-bloco secao--pouca" href="tel:${r.telefone.replace(/\D/g, "")}">Ligar para o restaurante</a>
        <p class="centro"><a class="link-toque" href="#/resultados">Escolher outro restaurante</a></p>
      </div>`;
  }
});
