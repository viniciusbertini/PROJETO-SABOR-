const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/mapa",
  numero: 13,
  titulo: "Mapa",
  aba: "busca",

  render() {
    const ui = SABORE.ui;
    const lista = SABORE.dados.buscar(SABORE.estado.get("filtros"), "distancia");
    // posição do pino: ângulo fixo por id, raio proporcional à distância
    const pos = r => {
      const ang = (r.id * 137.5) * Math.PI / 180, raio = Math.min(r.distanciaKm / 3, 1) * 42;
      return { x: 50 + Math.cos(ang) * raio, y: 50 + Math.sin(ang) * raio };
    };
    return `
      ${ui.topo("Mapa", "#/resultados")}
      <div class="mapa" role="group" aria-label="Mapa com ${lista.length} restaurantes">
        <div class="mapa__voce" style="left:50%;top:50%" aria-hidden="true"></div>
        <span class="mapa__voce-rotulo" aria-hidden="true">Você</span>
        ${lista.map(r => { const p = pos(r); return `<button type="button" class="mapa__pino"
          style="left:${p.x}%;top:${p.y}%" data-id="${r.id}"
          aria-label="${ui.esc(r.nome)}, ${ui.fmtKm(r.distanciaKm)}">${ui.icone("pin")}</button>`; }).join("")}
      </div>
      <div class="tela">
        <div id="selecionado" aria-live="polite"></div>
        <h2>Restaurantes no mapa (${lista.length})</h2>
        ${lista.map(ui.cardRestaurante).join("") || ui.vazio("Nada por aqui", "Nenhum restaurante com os filtros atuais.")}
      </div>`;
  },

  mount(params, query, raiz) {
    raiz.querySelectorAll(".mapa__pino").forEach(pino => pino.addEventListener("click", () => {
      raiz.querySelectorAll(".mapa__pino").forEach(p => p.removeAttribute("aria-pressed"));
      pino.setAttribute("aria-pressed", "true");
      const r = SABORE.dados.porId(pino.dataset.id);
      raiz.querySelector("#selecionado").innerHTML = `<p class="meta">Selecionado no mapa:</p>${SABORE.ui.cardRestaurante(r)}`;
    }));
  }
});
