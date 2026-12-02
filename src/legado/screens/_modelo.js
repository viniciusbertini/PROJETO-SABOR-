const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/exemplo",          
  numero: 0,
  titulo: "Título da tela",
  aba: "inicio",      

  render(params, query) {
    const ui = SABORE.ui;
    return `
      ${ui.topo("Título da tela")}
      <div class="tela">
        <p>Conteúdo da tela.</p>
        <button type="button" class="btn btn-primario btn-bloco" id="acao">Ação principal</button>
      </div>`;
  },

  mount(params, query, raiz) {
    raiz.querySelector("#acao").addEventListener("click", () => {
      SABORE.router.anunciar("Ação realizada");
    });
  }
});
