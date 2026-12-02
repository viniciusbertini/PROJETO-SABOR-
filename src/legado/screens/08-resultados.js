const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/resultados",
  numero: 8,
  titulo: "Resultados",
  aba: "busca",

  render(params, query) {
    const ui = SABORE.ui, est = SABORE.estado;


    if (query.q || query.culinaria || query.ordem) {
      if (query.q || query.culinaria) {
        est.set("filtros", query.q ? { texto: query.q } : { culinarias: [query.culinaria] });
        est.set("ordem", "relevancia");
      }
      if (query.ordem) est.set("ordem", query.ordem);
      history.replaceState(null, "", "#/resultados");
    }

    const f = est.get("filtros"), ordem = est.get("ordem");
    const lista = SABORE.dados.buscar(f, ordem);
    const nOrdem = SABORE.ORDENS.find(o => o.valor === ordem).rotulo;
    const nFiltros = SABORE.dados.contarFiltros(f);


    const ativos = [];
    if (f.texto) ativos.push(["texto", `"${ui.esc(f.texto)}"`]);
    (f.culinarias || []).forEach(c => ativos.push(["culinaria:" + c, SABORE.dados.culinaria(c).nome]));
    if (f.precoMax) ativos.push(["precoMax", "até " + SABORE.FAIXAS_PRECO[f.precoMax - 1].rotulo]);
    if (f.distanciaMax) ativos.push(["distanciaMax", `até ${f.distanciaMax} km`]);
    if (f.notaMin) ativos.push(["notaMin", `nota ${ui.fmtNota(f.notaMin)}+`]);
    if (f.abertoAgora) ativos.push(["abertoAgora", "Aberto agora"]);
    if (f.acessivel) ativos.push(["acessivel", "Acessível"]);

    return `
      ${ui.topo("Resultados", "#/busca")}
      <div class="tela">
        <div class="barra-acoes">
          <a class="chip" href="#/filtros">${ui.icone("filtro")} Filtros${nFiltros ? ` (${nFiltros})` : ""}</a>
          <a class="chip" href="#/mapa">${ui.icone("mapa")} Mapa</a>
        </div>

        ${ativos.length ? `<div class="filtros-ativos" aria-label="Filtros ativos">
          ${ativos.map(([chave, rot]) => `<button type="button" class="chip chip--ativo" data-remover="${chave}"
            aria-label="Remover filtro ${rot.replace(/"/g, "")}">${rot} <span aria-hidden="true">✕</span></button>`).join("")}
          <button type="button" class="link-toque" data-remover="tudo">Limpar tudo</button>
        </div>` : ""}

        <div class="linha-contagem">
        <p class="contagem" role="status"><strong>${lista.length}</strong> ${lista.length === 1 ? "restaurante encontrado" : "restaurantes encontrados"}</p>
        <label class="ordenar"><span>Ordenar por</span>
          <select id="ordem" class="campo campo--select">
            ${SABORE.ORDENS.map(o => `<option value="${o.valor}" ${o.valor === ordem ? "selected" : ""}>${o.rotulo}</option>`).join("")}
          </select></label>
        </div>

        ${lista.length ? lista.map(ui.cardRestaurante).join("")
          : ui.vazio("Nenhum restaurante com esses filtros",
              "Tente remover algum filtro ou buscar outro tipo de comida.",
              '<button type="button" class="btn btn-primario" data-remover="tudo">Limpar filtros</button>')}
      </div>`;
  },

  mount(params, query, raiz) {
    raiz.querySelector("#ordem").addEventListener("change", e => {
      SABORE.estado.set("ordem", e.target.value);
      SABORE.router.recarregar();
      SABORE.router.anunciar("Ordenado por " + e.target.selectedOptions[0].text);
    });
    raiz.addEventListener("click", e => {
      const b = e.target.closest("[data-remover]");
      if (!b) return;
      const chave = b.dataset.remover;
      let f = Object.assign({}, SABORE.estado.get("filtros"));
      if (chave === "tudo") f = {};
      else if (chave.startsWith("culinaria:")) f.culinarias = f.culinarias.filter(c => c !== chave.split(":")[1]);
      else delete f[chave];
      SABORE.estado.set("filtros", f);
      SABORE.router.recarregar();
      SABORE.router.anunciar("Filtro removido");
    });
  }
});
