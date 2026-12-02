const SABORE = window.SABORE ||= {};
SABORE.router.tela({
  rota: "/splash",
  numero: 1,
  titulo: "Bem-vindo",
  semAbas: true,

  render() {
    const destino = SABORE.estado.get("logado") ? "#/home" : "#/login";
    return `
      <section class="splash">
        <div class="splash__logo" aria-hidden="true">${SABORE.ui.icone("talheres", "splash__icone")}</div>
        <h1>Saborê</h1>
        <p class="splash__sub">Guia gastronômico</p>
        <p class="splash__frase">Descubra sabores que combinam com você.</p>
        <a class="btn btn-claro btn-bloco" href="${destino}">Começar</a>
      </section>`;
  }
});
