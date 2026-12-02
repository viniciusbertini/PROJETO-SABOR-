const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/perfil",
  numero: 19,
  titulo: "Perfil",
  aba: "perfil",

  render() {
    const ui = SABORE.ui, est = SABORE.estado;
    const nome = est.get("nome") || "Visitante";
    const email = est.get("email");
    const prefs = est.get("preferencias");
    const feedbacks = est.get("feedbacks");
    const iniciais = nome.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();

    return `
      ${ui.topo("Perfil", "#/home")}
      <div class="tela">
        <div class="perfil-cab">
          <span class="avatar" aria-hidden="true">${ui.esc(iniciais)}</span>
          <div>
            <h2 class="perfil-cab__nome">${ui.esc(nome)}</h2>
            <p class="meta">${email ? ui.esc(email) : "Entrou sem conta"}</p>
          </div>
        </div>

        <ul class="numeros" aria-label="Seu uso do Saborê">
          <li><strong>${est.get("favoritos").length}</strong><span>Favoritos</span></li>
          <li><strong>${feedbacks.length}</strong><span>Avaliações</span></li>
          <li><strong>${est.get("buscasRecentes").length}</strong><span>Buscas</span></li>
        </ul>

        <form id="form-prefs" class="secao">
          <fieldset class="grupo">
            <legend>Preferências gastronômicas</legend>
            <div class="chips">${SABORE.CULINARIAS.map(c => ui.opcao("checkbox", "pref", c.chave, c.nome, prefs.includes(c.chave))).join("")}</div>
          </fieldset>
          <button type="submit" class="btn btn-secundario btn-bloco">Salvar preferências</button>
        </form>

        <ul class="lista-links secao">
          <li><a href="#/favoritos">${ui.icone("coracao")} Meus favoritos <span class="seta-fim">${ui.icone("seta")}</span></a></li>
          <li><a href="#minhas-avaliacoes" id="ir-avaliacoes">${ui.icone("estrela")} Minhas avaliações <span class="seta-fim">${ui.icone("seta")}</span></a></li>
          <li><a href="#/configuracoes">${ui.icone("engrenagem")} Configurações <span class="seta-fim">${ui.icone("seta")}</span></a></li>
        </ul>

        <section class="secao" id="minhas-avaliacoes" tabindex="-1" aria-labelledby="t-minhas">
          <h2 id="t-minhas">Minhas avaliações</h2>
          ${feedbacks.length ? `<ul class="comentarios">${feedbacks.slice().reverse().map(f => {
            const r = SABORE.dados.porId(f.restaurante);
            return `<li class="comentario"><p><strong>${r ? ui.esc(r.nome) : "Restaurante"}</strong> ·
              <span class="nota">${ui.icone("estrela")} ${f.nota}<span class="sr-only"> de 5</span></span></p>
              ${f.comentario ? `<p>${ui.esc(f.comentario)}</p>` : ""}
              <p class="meta">${new Date(f.data).toLocaleDateString("pt-BR")}</p></li>`; }).join("")}</ul>`
            : `<p class="meta">Você ainda não avaliou nenhuma visita.</p>`}
        </section>

        <button type="button" class="btn btn-perigo btn-bloco secao" id="sair">${ui.icone("sair")} Sair</button>
      </div>`;
  },

  mount(params, query, raiz) {
    const est = SABORE.estado;
    raiz.querySelector("#form-prefs").addEventListener("submit", e => {
      e.preventDefault();
      est.set("preferencias", [...raiz.querySelectorAll('input[name="pref"]:checked')].map(i => i.value));
      e.submitter.textContent = "✓ Preferências salvas";
      SABORE.router.anunciar("Preferências salvas");
    });
    raiz.querySelector("#ir-avaliacoes").addEventListener("click", e => {
      e.preventDefault();
      const alvo = raiz.querySelector("#minhas-avaliacoes");
      alvo.scrollIntoView({ behavior: "smooth" }); alvo.focus({ preventScroll: true });
    });
    raiz.querySelector("#sair").addEventListener("click", () => {
      est.set("logado", false); est.set("nome", ""); est.set("email", "");
      SABORE.router.ir("/login");
    });
  }
});
