const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/busca",
  numero: 6,
  titulo: "Buscar",
  aba: "busca",

  render() {
    const ui = SABORE.ui;
    const recentes = SABORE.estado.get("buscasRecentes");
    return `
      ${ui.topo("Buscar")}
      <div class="tela">
        <form id="form-busca" role="search">
          <label class="rotulo" for="q">O que você está procurando?</label>
          <div class="busca-linha">
            <input class="campo" id="q" name="q" type="search" autocomplete="off"
              placeholder="Ex.: japonesa, sushi, pizza" aria-describedby="dica-busca">
            <button type="submit" class="btn btn-primario">Buscar</button>
          </div>
          <p id="dica-busca" class="meta">Digite um tipo de comida ou o nome de um restaurante.</p>
        </form>

        <section class="secao" aria-labelledby="tit-sug" id="bloco-sugestoes" hidden>
          <h2 id="tit-sug">Restaurantes encontrados</h2>
          <ul id="sugestoes" class="lista-links"></ul>
        </section>

        ${recentes.length ? `
        <section class="secao" aria-labelledby="tit-rec">
          <h2 id="tit-rec">Buscas recentes</h2>
          <ul class="lista-links">
            ${recentes.map(b => `<li><a href="#/resultados?q=${encodeURIComponent(b)}">${ui.icone("relogio")} ${ui.esc(b)}</a></li>`).join("")}
          </ul>
        </section>` : ""}

        <section class="secao" aria-labelledby="tit-tipos">
          <h2 id="tit-tipos">Buscar por tipo de comida</h2>
          <div class="chips">
            ${SABORE.CULINARIAS.map(c => `<a class="chip" href="#/resultados?culinaria=${c.chave}">${c.nome}</a>`).join("")}
          </div>
        </section>
      </div>`;
  },

  mount(params, query, raiz) {
    const campo = raiz.querySelector("#q");
    const bloco = raiz.querySelector("#bloco-sugestoes");
    const lista = raiz.querySelector("#sugestoes");
    campo.focus();

    campo.addEventListener("input", () => {
      const txt = campo.value.trim();
      const achados = txt.length < 2 ? [] : SABORE.dados.buscar({ texto: txt }).slice(0, 5);
      bloco.hidden = achados.length === 0;
      lista.innerHTML = achados.map(r => `<li><a href="#/restaurante/${r.id}">${SABORE.ui.esc(r.nome)}
        <span class="meta">${SABORE.dados.culinaria(r.culinaria).nome} · ${SABORE.ui.fmtKm(r.distanciaKm)}</span></a></li>`).join("");
    });

    raiz.querySelector("#form-busca").addEventListener("submit", e => {
      e.preventDefault();
      const txt = campo.value.trim();
      if (!txt) { campo.focus(); SABORE.router.anunciar("Digite o que você procura"); return; }
      SABORE.estado.registrarBusca(txt);
      SABORE.router.ir("/resultados?q=" + encodeURIComponent(txt));
    });
  }
});
