const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/home",
  numero: 4,
  titulo: "Início",
  aba: "inicio",

  render() {
    const ui = SABORE.ui;
    const nome = SABORE.estado.get("nome");
    const local = SABORE.estado.get("local");
    const proximos = SABORE.dados.buscar({}, "distancia").slice(0, 3);
    const recomendados = SABORE.dados.buscar({ notaMin: 4.6 }, "nota").slice(0, 3);

    const categorias = SABORE.CULINARIAS.map(c => `
      <li><a class="categoria" href="#/resultados?culinaria=${c.chave}">
        <span class="categoria__icone">${ui.icone(c.icone)}</span>${c.nome}
      </a></li>`).join("");

    return `
      <header class="home-cabecalho">
        <h1>${nome ? `Olá, ${ui.esc(nome)}!` : "Olá!"}</h1>
        <p>O que você quer comer hoje?</p>
        <a class="campo-busca" href="#/busca">
          ${ui.icone("lupa")}<span>Buscar restaurante ou tipo de comida</span>
        </a>
        <a class="local" href="#/localizacao">
          ${ui.icone("pin")}<span>Perto de: <strong>${ui.esc(local)}</strong> (alterar)</span>
        </a>
      </header>

      <div class="tela">
        <section class="secao" aria-labelledby="tit-categorias">
          <div class="secao__cab"><h2 id="tit-categorias">Categorias</h2><a href="#/categorias">Ver todas</a></div>
          <ul class="categorias">${categorias}</ul>
        </section>

        <section class="secao" aria-labelledby="tit-proximos">
          <div class="secao__cab">
            <h2 id="tit-proximos">Perto de você</h2>
            <a href="#/resultados?ordem=distancia">Ver todos</a>
          </div>
          ${proximos.map(ui.cardRestaurante).join("")}
        </section>

        <section class="secao" aria-labelledby="tit-recomendados">
          <div class="secao__cab">
            <h2 id="tit-recomendados">Mais bem avaliados</h2>
            <a href="#/resultados?ordem=nota">Ver todos</a>
          </div>
          ${recomendados.map(ui.cardRestaurante).join("")}
        </section>
      </div>`;
  }
});
