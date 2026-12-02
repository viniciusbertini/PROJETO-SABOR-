const SABORE = window.SABORE ||= {};

window.SABORE = window.SABORE || {};

SABORE.ui = (function () {

  const PATHS = {
    casa: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    lupa: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
    coracao: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    voltar: '<path d="M15 5l-7 7 7 7"/>',
    fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    estrela: '<path fill="currentColor" stroke="none" d="M12 2.5l2.9 6.1 6.6.7-5 4.5 1.5 6.5L12 17l-6 3.3 1.5-6.5-5-4.5 6.6-.7z"/>',
    filtro: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    acessivel: '<circle cx="12" cy="4" r="1.8"/><path d="M6 8h12M12 8v6l-4 7M12 14l4 7"/>',
    mapa: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
    seta: '<path d="M9 5l7 7-7 7"/>',
    talheres: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.5 0-4 3-4 7 0 2 1 3 4 3"/>',
    olho: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    sair: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
    sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
    /* categorias */
    peixe: '<path d="M3 12c3-5 9-6 14-2l4-3v10l-4-3c-5 4-11 3-14-2z"/><circle cx="8" cy="11" r=".8" fill="currentColor"/>',
    pizza: '<path d="M12 3L3 20h18z"/><circle cx="12" cy="12" r="1.2"/><circle cx="9.5" cy="16" r="1.2"/><circle cx="14.5" cy="16" r="1.2"/>',
    panela: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6V4M15 6V4"/>',
    burger: '<path d="M4 10a8 6 0 0 1 16 0zM3 14h18M5 17h14v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>',
    pimenta: '<path d="M6 20c7 0 13-5 13-12a3 3 0 0 0-5-1c-1 6-4 10-8 13zM16 6c0-2 1-3 3-3"/>',
    tigela: '<path d="M3 11h18a9 9 0 0 1-18 0zM8 7l3-4M13 7l4-4"/>',
    folha: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>',
    cafe: '<path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2"/>'
  };

  function icone(nome, classe = "icone") {
    return `<svg class="${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[nome] || ""}</svg>`;
  }

  const fmtNota = n => n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const fmtKm = km => km < 1 ? `${Math.round(km * 1000)} m` : `${km.toLocaleString("pt-BR")} km`;
  const fmtReais = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const fmtQtd = q => q >= 1000 ? `${(q / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(q);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function nota(r, comQtd = true) {
    return `<span class="nota">${icone("estrela")}
      <span><span class="sr-only">Nota </span>${fmtNota(r.nota)}<span class="sr-only"> de 5</span></span>
      ${comQtd ? `<span class="nota__qtd">(${fmtQtd(r.numAvaliacoes)}<span class="sr-only"> avaliações</span>)</span>` : ""}
    </span>`;
  }

  function preco(valor) {
    const faixa = SABORE.FAIXAS_PRECO.find(f => f.valor === valor);
    return `<span aria-hidden="true">${faixa.rotulo}</span><span class="sr-only">Preço: ${faixa.descricao}</span>`;
  }

  function statusAberto(r) {
    return SABORE.dados.estaAberto(r)
      ? `<span class="status-aberto">Aberto</span>`
      : `<span class="status-fechado">Fechado</span>`;
  }

  function foto(r, classe = "card-rest__foto") {
    if (r.foto) return `<img class="${classe}" src="${r.foto}" alt="Prato do restaurante ${esc(r.nome)}">`;
    return `<div class="${classe} foto-placeholder" aria-hidden="true">${esc(SABORE.dados.culinaria(r.culinaria).nome)}</div>`;
  }

  function botaoFavorito(r) {
    const fav = SABORE.estado.ehFavorito(r.id);
    return `<button type="button" class="btn-icone" data-favoritar="${r.id}" aria-pressed="${fav}"
      aria-label="Favoritar ${esc(r.nome)}">${icone("coracao")}</button>`;
  }

  function cardRestaurante(r) {
    return `<article class="card-rest">
      ${foto(r)}
      <div class="card-rest__corpo">
        <h3 class="card-rest__nome"><a class="card-rest__link" href="#/restaurante/${r.id}">${esc(r.nome)}</a></h3>
        <p class="meta">${nota(r)}</p>
        <p class="meta">${SABORE.dados.culinaria(r.culinaria).nome} · ${preco(r.preco)} · ${fmtKm(r.distanciaKm)}</p>
        <p class="meta">${statusAberto(r)} · até ${r.fecha}</p>
      </div>
      ${botaoFavorito(r)}
    </article>`;
  }

  function topo(titulo, voltarPara = null) {
    const voltar = voltarPara
      ? `<a class="btn-icone" href="${voltarPara}" aria-label="Voltar">${icone("voltar")}</a>`
      : `<button type="button" class="btn-icone" data-voltar aria-label="Voltar">${icone("voltar")}</button>`;
    return `<header class="topo">${voltar}<h1>${esc(titulo)}</h1></header>`;
  }

  return { icone, nota, preco, statusAberto, foto, botaoFavorito, cardRestaurante, topo,
           fmtNota, fmtKm, fmtReais, esc };
})();

document.addEventListener("click", function (e) {
  const fav = e.target.closest("[data-favoritar]");
  if (fav) {
    const ativo = SABORE.estado.alternarFavorito(fav.dataset.favoritar);
    fav.setAttribute("aria-pressed", String(ativo));
    SABORE.router.anunciar(ativo ? "Adicionado aos favoritos" : "Removido dos favoritos");
    return;
  }
  if (e.target.closest("[data-voltar]")) {
    history.length > 1 ? history.back() : (location.hash = "#/home");
  }
});

Object.assign(SABORE.ui, {

  opcao(tipo, nome, valor, rotulo, marcado) {
    return `<label class="opcao">
      <input type="${tipo}" name="${nome}" value="${valor}" ${marcado ? "checked" : ""}>
      <span>${rotulo}</span></label>`;
  },

  interruptor(id, rotulo, ligado, ajuda = "") {
    return `<label class="interruptor" for="${id}">
      <span class="interruptor__texto">${rotulo}${ajuda ? `<small>${ajuda}</small>` : ""}</span>
      <input type="checkbox" role="switch" id="${id}" ${ligado ? "checked" : ""}>
      <span class="interruptor__trilho" aria-hidden="true"></span></label>`;
  },

  vazio(titulo, texto, acaoHtml = "") {
    return `<div class="vazio"><h2>${titulo}</h2><p>${texto}</p>${acaoHtml}</div>`;
  },

  cabecalhoRestaurante(r, abaAtiva) {
    const ui = SABORE.ui;
    const abas = [
      ["", "Detalhes"], ["/acessibilidade", "Acessibilidade"],
      ["/cardapio", "Cardápio"], ["/avaliacoes", "Avaliações"]
    ];
    return `
      <div class="rest-capa">
        ${ui.foto(r, "rest-capa__foto")}
        <div class="rest-capa__acoes">
          <button type="button" class="btn-icone btn-icone--claro" data-voltar aria-label="Voltar">${ui.icone("voltar")}</button>
          ${ui.botaoFavorito(r).replace('class="btn-icone"', 'class="btn-icone btn-icone--claro"')}
        </div>
      </div>
      <header class="rest-cab">
        <h1>${ui.esc(r.nome)}</h1>
        <p class="meta">${ui.nota(r)} · ${SABORE.dados.culinaria(r.culinaria).nome} · ${ui.preco(r.preco)}</p>
        <p class="meta">${ui.icone("pin", "icone icone--sm")} ${ui.fmtKm(r.distanciaKm)} · ${ui.statusAberto(r)} · ${r.abre} às ${r.fecha}</p>
      </header>
      <nav class="abas" aria-label="Seções do restaurante">
        ${abas.map(([sufixo, nome]) => `<a href="#/restaurante/${r.id}${sufixo}" ${sufixo === abaAtiva ? 'aria-current="page"' : ""}>${nome}</a>`).join("")}
      </nav>`;
  },

  ctaEscolher(r) {
    return `<div class="cta-fixo">
      <a class="btn btn-primario btn-bloco" href="#/restaurante/${r.id}/escolha">Escolher este restaurante</a></div>`;
  },

  naoEncontrado() {
    return `${SABORE.ui.topo("Restaurante não encontrado", "#/home")}
      <div class="tela">${SABORE.ui.vazio("Não encontramos este restaurante", "Ele pode ter saído do guia.",
        '<a class="btn btn-primario" href="#/busca">Fazer nova busca</a>')}</div>`;
  }
});
