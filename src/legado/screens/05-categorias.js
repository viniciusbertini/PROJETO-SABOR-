const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/categorias",
  numero: 5,
  titulo: "Categorias",
  aba: "inicio",

  render() {
    const ui = SABORE.ui;
    const total = c => SABORE.restaurantes.filter(r => r.culinaria === c).length;
    return `
      ${ui.topo("Categorias", "#/home")}
      <div class="tela">
        <ul class="grade-categorias">
          ${SABORE.CULINARIAS.map(c => { const n = total(c.chave); return `<li>
            <a class="card-categoria" href="#/resultados?culinaria=${c.chave}">
              <span class="card-categoria__icone">${ui.icone(c.icone)}</span>
              <span class="card-categoria__nome">${c.nome}</span>
              <span class="meta">${n === 0 ? "Em breve" : n === 1 ? "1 restaurante" : n + " restaurantes"}</span>
            </a></li>`; }).join("")}
        </ul>
      </div>`;
  }
});
