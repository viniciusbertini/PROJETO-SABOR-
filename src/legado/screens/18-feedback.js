const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/restaurante/:id/feedback",
  numero: 18,
  titulo: "Como foi sua visita?",

  render(params) {
    const ui = SABORE.ui, r = SABORE.dados.porId(params.id);
    if (!r) return ui.naoEncontrado();
    const rotulos = ["Muito ruim", "Ruim", "Boa", "Muito boa", "Excelente"];
    return `
      ${ui.topo("Avaliar visita")}
      <form id="form-fb" class="tela" novalidate>
        <h2>Como foi no ${ui.esc(r.nome)}?</h2>

        <fieldset class="grupo">
          <legend>Sua nota <span class="obrigatorio">(obrigatório)</span></legend>
          <div class="estrelas">
            ${[1, 2, 3, 4, 5].map(n => `<label class="estrela">
              <input type="radio" name="nota" value="${n}">
              <span aria-hidden="true">${ui.icone("estrela")}</span>
              <span class="sr-only">${n} ${n === 1 ? "estrela" : "estrelas"}, ${rotulos[n - 1]}</span></label>`).join("")}
          </div>
          <p class="meta" id="nota-texto" aria-hidden="true">Toque em uma estrela</p>
          <p class="erro" id="erro-nota" hidden>Escolha uma nota de 1 a 5.</p>
        </fieldset>

        <fieldset class="grupo">
          <legend>As informações de acessibilidade estavam corretas?</legend>
          <div class="chips">
            ${ui.opcao("radio", "acess", "sim", "Sim", false)}
            ${ui.opcao("radio", "acess", "nao", "Não", false)}
            ${ui.opcao("radio", "acess", "nsa", "Não sei", false)}
          </div>
        </fieldset>

        <label class="rotulo" for="comentario">Comentário <small>(opcional)</small></label>
        <textarea class="campo" id="comentario" rows="4" maxlength="300" placeholder="Conte o que achou da comida, do atendimento e do lugar"></textarea>

        <button type="submit" class="btn btn-primario btn-bloco">Enviar avaliação</button>
      </form>`;
  },

  mount(params, query, raiz) {
    const form = raiz.querySelector("#form-fb");
    if (!form) return;
    const rotulos = ["Muito ruim", "Ruim", "Boa", "Muito boa", "Excelente"];
    form.querySelectorAll('input[name="nota"]').forEach(i => i.addEventListener("change", () => {
      raiz.querySelector("#nota-texto").textContent = `${i.value} de 5 — ${rotulos[i.value - 1]}`;
      form.querySelector(".estrelas").dataset.nota = i.value;
      raiz.querySelector("#erro-nota").hidden = true;
    }));
    form.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(form);
      if (!d.get("nota")) {
        raiz.querySelector("#erro-nota").hidden = false;
        form.querySelector('input[name="nota"]').focus();
        SABORE.router.anunciar("Escolha uma nota de 1 a 5");
        return;
      }
      SABORE.estado.set("feedbacks", SABORE.estado.get("feedbacks").concat({
        restaurante: Number(params.id), nota: Number(d.get("nota")), acess: d.get("acess"),
        comentario: raiz.querySelector("#comentario").value.trim(), data: new Date().toISOString()
      }));
      raiz.querySelector(".tela").innerHTML = `
        <div class="confirmacao">
          <span class="confirmacao__check" aria-hidden="true">✓</span>
          <h2 tabindex="-1" id="obrigado">Obrigado pela avaliação!</h2>
          <p>Ela ajuda outras pessoas a escolher onde comer.</p>
        </div>
        <a class="btn btn-primario btn-bloco" href="#/home">Voltar ao início</a>`;
      raiz.querySelector("#obrigado").focus();
    });
  }
});
