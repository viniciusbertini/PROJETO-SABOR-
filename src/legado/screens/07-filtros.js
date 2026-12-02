const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/filtros",
  numero: 7,
  titulo: "Filtros",
  aba: "busca",

  render() {
    const ui = SABORE.ui;
    const f = SABORE.estado.get("filtros");
    const sel = (atual, valor) => String(atual || "") === String(valor);

    return `
      ${ui.topo("Filtros", "#/resultados")}
      <form id="form-filtros" class="tela">
        <fieldset class="grupo">
          <legend>Tipo de comida</legend>
          <div class="chips">${SABORE.CULINARIAS.map(c =>
            ui.opcao("checkbox", "culinarias", c.chave, c.nome, (f.culinarias || []).includes(c.chave))).join("")}</div>
        </fieldset>

        <fieldset class="grupo">
          <legend>Preço por pessoa</legend>
          <div class="chips">
            ${ui.opcao("radio", "precoMax", "", "Qualquer", !f.precoMax)}
            ${SABORE.FAIXAS_PRECO.map(p => ui.opcao("radio", "precoMax", p.valor,
              `até ${p.rotulo} <small>(${p.descricao})</small>`, sel(f.precoMax, p.valor))).join("")}
          </div>
        </fieldset>

        <fieldset class="grupo">
          <legend>Distância</legend>
          <div class="chips">
            ${ui.opcao("radio", "distanciaMax", "", "Qualquer", !f.distanciaMax)}
            ${[1, 3, 5].map(km => ui.opcao("radio", "distanciaMax", km, `até ${km} km`, sel(f.distanciaMax, km))).join("")}
          </div>
        </fieldset>

        <fieldset class="grupo">
          <legend>Avaliação mínima</legend>
          <div class="chips">
            ${ui.opcao("radio", "notaMin", "", "Qualquer", !f.notaMin)}
            ${[4.5, 4, 3.5].map(n => ui.opcao("radio", "notaMin", n, `${ui.fmtNota(n)} ou mais`, sel(f.notaMin, n))).join("")}
          </div>
        </fieldset>

        <fieldset class="grupo">
          <legend>Horário e acessibilidade</legend>
          ${ui.interruptor("abertoAgora", "Aberto agora", f.abertoAgora)}
          ${ui.interruptor("acessivel", "Acessível para cadeira de rodas", f.acessivel, "Entrada sem degraus e banheiro adaptado")}
        </fieldset>

        <div class="cta-fixo cta-fixo--duplo">
          <button type="button" class="btn btn-secundario" id="limpar">Limpar</button>
          <button type="submit" class="btn btn-primario" id="aplicar">Ver resultados</button>
        </div>
      </form>`;
  },

  mount(params, query, raiz) {
    const form = raiz.querySelector("#form-filtros");
    const botao = raiz.querySelector("#aplicar");

    function lerFiltros() {
      const d = new FormData(form);
      const f = { texto: SABORE.estado.get("filtros").texto };
      const cul = d.getAll("culinarias"); if (cul.length) f.culinarias = cul;
      ["precoMax", "distanciaMax", "notaMin"].forEach(k => { if (d.get(k)) f[k] = Number(d.get(k)); });
      if (form.abertoAgora.checked) f.abertoAgora = true;
      if (form.acessivel.checked) f.acessivel = true;
      if (!f.texto) delete f.texto;
      return f;
    }

    function atualizarContagem() {
      const n = SABORE.dados.buscar(lerFiltros()).length;
      botao.textContent = n === 1 ? "Ver 1 resultado" : `Ver ${n} resultados`;
      botao.disabled = n === 0;
      if (n === 0) botao.textContent = "Nenhum resultado";
    }

    form.addEventListener("change", atualizarContagem);
    raiz.querySelector("#limpar").addEventListener("click", () => {
      form.querySelectorAll("input[type=checkbox]").forEach(i => { i.checked = false; });
      form.querySelectorAll('input[type=radio][value=""]').forEach(i => { i.checked = true; });
      atualizarContagem();
      SABORE.router.anunciar("Filtros limpos");
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      SABORE.estado.set("filtros", lerFiltros());
      SABORE.router.ir("/resultados");
    });
    atualizarContagem();
  }
});
