const SABORE = window.SABORE ||= {};

window.SABORE = window.SABORE || {};

SABORE.router = (function () {
  const telas = [];

  const PLANEJADAS = [
    { numero: 1,  rota: "/splash",                         titulo: "Abertura" },
    { numero: 2,  rota: "/login",                          titulo: "Login e cadastro" },
    { numero: 3,  rota: "/localizacao",                    titulo: "Localização" },
    { numero: 4,  rota: "/home",                           titulo: "Página inicial", aba: "inicio" },
    { numero: 5,  rota: "/categorias",                     titulo: "Categorias", aba: "inicio" },
    { numero: 6,  rota: "/busca",                          titulo: "Pesquisa", aba: "busca" },
    { numero: 7,  rota: "/filtros",                        titulo: "Filtros", aba: "busca" },
    { numero: 8,  rota: "/resultados",                     titulo: "Resultados", aba: "busca" },
    { numero: 9,  rota: "/restaurante/:id",                titulo: "Detalhes do restaurante" },
    { numero: 10, rota: "/restaurante/:id/acessibilidade", titulo: "Acessibilidade" },
    { numero: 11, rota: "/restaurante/:id/cardapio",       titulo: "Cardápio" },
    { numero: 12, rota: "/restaurante/:id/avaliacoes",     titulo: "Avaliações" },
    { numero: 13, rota: "/mapa",                           titulo: "Mapa", aba: "busca" },
    { numero: 14, rota: "/restaurante/:id/rota",           titulo: "Como chegar" },
    { numero: 15, rota: "/favoritos",                      titulo: "Favoritos", aba: "favoritos" },
    { numero: 16, rota: "/comparar",                       titulo: "Comparar restaurantes", aba: "favoritos" },
    { numero: 17, rota: "/restaurante/:id/escolha",        titulo: "Confirmação" },
    { numero: 18, rota: "/restaurante/:id/feedback",       titulo: "Avaliação pós-visita" },
    { numero: 19, rota: "/perfil",                         titulo: "Perfil", aba: "perfil" },
    { numero: 20, rota: "/configuracoes",                  titulo: "Configurações", aba: "perfil" }
  ];

  let raiz, regiaoAviso, primeiraCarga = true;

  function tela(def) { telas.push(def); }

  function casar(padrao, caminho) {
    const p = padrao.split("/").filter(Boolean), c = caminho.split("/").filter(Boolean);
    if (p.length !== c.length) return null;
    const params = {};
    for (let i = 0; i < p.length; i++) {
      if (p[i].startsWith(":")) params[p[i].slice(1)] = decodeURIComponent(c[i]);
      else if (p[i] !== c[i]) return null;
    }
    return params;
  }

  function lerHash() {
    let bruto = location.hash.replace(/^#/, "");
    if (!bruto.startsWith("/")) bruto = "/splash";
    const [caminho, qs = ""] = bruto.split("?");
    return { caminho, query: Object.fromEntries(new URLSearchParams(qs)) };
  }

  function telaEmConstrucao(plano) {
    return {
      ...plano,
      render: () => `${SABORE.ui.topo(plano.titulo)}
        <section class="em-construcao">
          <span class="etiqueta">Tela ${plano.numero} — em construção</span>
          <p>Esta tela faz parte do plano e ainda será desenvolvida.</p>
          <a class="btn btn-secundario" href="#/home">Voltar ao início</a>
        </section>`
    };
  }

  function encontrar(caminho) {
    for (const t of telas) { const p = casar(t.rota, caminho); if (p) return { t, params: p }; }
    for (const t of PLANEJADAS) { const p = casar(t.rota, caminho); if (p) return { t: telaEmConstrucao(t), params: p }; }
    return { t: telaEmConstrucao({ numero: "?", titulo: "Página não encontrada" }), params: {} };
  }

  function anunciar(texto) {
    regiaoAviso = document.getElementById("aviso");
    if (!regiaoAviso) return;
    regiaoAviso.textContent = "";
    setTimeout(() => { regiaoAviso.textContent = texto; }, 50);
  }

  return { tela, encontrar, lerHash, anunciar, recarregar: () => window.dispatchEvent(new Event("sabore:recarregar")), ir: rota => { location.hash = "#" + rota; } };
})();

SABORE.aplicarPreferencias = function () {
  const html = document.documentElement;
  html.classList.toggle("texto-maior", !!SABORE.estado.get("textoMaior"));
  html.classList.toggle("alto-contraste", !!SABORE.estado.get("altoContraste"));
};
