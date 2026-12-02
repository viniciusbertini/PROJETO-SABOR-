const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/favoritos",
  numero: 15,
  titulo: "Favoritos",
  aba: "favoritos",

  render() {
    const ui = SABORE.ui;
    const favs = SABORE.estado.get("favoritos").map(SABORE.dados.porId).filter(Boolean);
    return `
      ${ui.topo("Favoritos", "#/home")}
      <div class="tela">
        ${favs.length ? `
          <p class="contagem">${favs.length} ${favs.length === 1 ? "restaurante salvo" : "restaurantes salvos"}</p>
          ${favs.map(ui.cardRestaurante).join("")}
          <a class="btn btn-secundario btn-bloco secao" href="#/comparar">Comparar restaurantes</a>`
        : ui.vazio("Você ainda não tem favoritos",
            "Toque no coração de um restaurante para guardá-lo aqui.",
            '<a class="btn btn-primario" href="#/busca">Buscar restaurantes</a>')}
      </div>`;
  }
});
