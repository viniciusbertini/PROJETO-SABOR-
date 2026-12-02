const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/configuracoes",
  numero: 20,
  titulo: "Configurações",
  aba: "perfil",

  render() {
    const ui = SABORE.ui, est = SABORE.estado;
    return `
      ${ui.topo("Configurações", "#/perfil")}
      <div class="tela">
        <fieldset class="grupo">
          <legend>Geral</legend>
          ${ui.interruptor("notificacoes", "Notificações", est.get("notificacoes"), "Avisos de novos restaurantes perto de você")}
        </fieldset>

        <fieldset class="grupo">
          <legend>Acessibilidade</legend>
          ${ui.interruptor("textoMaior", "Texto maior", est.get("textoMaior"), "Aumenta todos os textos do app")}
          ${ui.interruptor("altoContraste", "Alto contraste", est.get("altoContraste"), "Textos e bordas mais escuros")}
          ${ui.interruptor("soAcessiveis", "Só lugares acessíveis", !!est.get("filtros").acessivel, "Liga o filtro de acessibilidade nas buscas")}
        </fieldset>

        <ul class="lista-links">
          <li><a href="#/localizacao">${ui.icone("pin")} Localização: ${ui.esc(est.get("local"))} <span class="seta-fim">${ui.icone("seta")}</span></a></li>
        </ul>

        <details class="sobre secao">
          <summary>Sobre o Saborê</summary>
          <p>Guia gastronômico inclusivo criado no Projeto A3 de Usabilidade e Desenvolvimento Web e Mobile.
            Os restaurantes e preços são fictícios.</p>
          <p class="meta">Versão 1.0 (protótipo V1)</p>
        </details>

        <section class="secao zona-lab" aria-labelledby="t-lab">
          <h2 id="t-lab">Área do LAB</h2>
          <p class="meta">Apaga conta de teste, favoritos, buscas e preferências. Use entre um participante e outro.</p>
          <button type="button" class="btn btn-perigo btn-bloco" id="limpar">Limpar todos os dados</button>
        </section>
      </div>`;
  },

  mount(params, query, raiz) {
    const est = SABORE.estado;
    const ligar = (id, fn) => raiz.querySelector("#" + id).addEventListener("change", e => {
      fn(e.target.checked);
      SABORE.router.anunciar(`${e.target.closest("label").querySelector(".interruptor__texto").firstChild.textContent.trim()} ${e.target.checked ? "ligado" : "desligado"}`);
    });
    ligar("notificacoes", v => est.set("notificacoes", v));
    ligar("textoMaior", v => { est.set("textoMaior", v); SABORE.aplicarPreferencias(); });
    ligar("altoContraste", v => { est.set("altoContraste", v); SABORE.aplicarPreferencias(); });
    ligar("soAcessiveis", v => {
      const f = Object.assign({}, est.get("filtros"));
      if (v) f.acessivel = true; else delete f.acessivel;
      est.set("filtros", f);
    });
    raiz.querySelector("#limpar").addEventListener("click", () => {
      if (!confirm("Apagar todos os dados do app neste aparelho?")) return;
      est.limpar();
      SABORE.aplicarPreferencias();
      SABORE.router.ir("/splash");
    });
  }
});
