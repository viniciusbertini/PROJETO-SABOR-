const SABORE = window.SABORE ||= {};

(function () {
  const ui = () => SABORE.ui;


  function telaRestaurante({ rota, numero, titulo, aba, conteudo, mount }) {
    SABORE.router.tela({
      rota, numero, titulo,
      render(params) {
        const r = SABORE.dados.porId(params.id);
        if (!r) return ui().naoEncontrado();
        return `${ui().cabecalhoRestaurante(r, aba)}
          <div class="tela">${conteudo(r)}</div>${ui().ctaEscolher(r)}`;
      },
      mount
    });
  }

  const sim = (ok, texto) => `<li class="item-acess ${ok ? "item-acess--sim" : "item-acess--nao"}">
    <span class="item-acess__marca" aria-hidden="true">${ok ? "✓" : "✕"}</span>
    <span>${texto}: <strong>${ok ? "Sim" : "Não"}</strong></span></li>`;


  telaRestaurante({
    rota: "/restaurante/:id", numero: 9, titulo: "Detalhes do restaurante", aba: "",
    conteudo: r => {
      const a = r.acessibilidade, comparando = SABORE.estado.get("comparar").includes(r.id);
      const av = SABORE.dados.avaliacoesDe(r)[0];
      return `
        <p>${ui().esc(r.descricao)}</p>

        <dl class="info-lista">
          <div><dt>${ui().icone("relogio")} Horário hoje</dt><dd>${r.abre} às ${r.fecha} · ${ui().statusAberto(r)}</dd></div>
          <div><dt>${ui().icone("pin")} Endereço</dt><dd>${ui().esc(r.endereco)}</dd></div>
          <div><dt>Telefone</dt><dd><a href="tel:${r.telefone.replace(/\D/g, "")}">${r.telefone}</a></dd></div>
          <div><dt>Pagamento</dt><dd>${r.pagamentos.join(", ")}</dd></div>
          <div><dt>Comodidades</dt><dd>${r.comodidades.join(", ") || "Não informado"}</dd></div>
          <div><dt>Preço</dt><dd>${SABORE.FAIXAS_PRECO[r.preco - 1].rotulo} — ${SABORE.FAIXAS_PRECO[r.preco - 1].descricao}</dd></div>
        </dl>

        <section class="secao" aria-labelledby="t-acess">
          <div class="secao__cab"><h2 id="t-acess">Acessibilidade</h2>
            <a href="#/restaurante/${r.id}/acessibilidade">Ver detalhes</a></div>
          <ul class="lista-acess">${sim(a.entrada, "Entrada sem degraus")}${sim(a.banheiro, "Banheiro adaptado")}</ul>
        </section>

        <section class="secao" aria-labelledby="t-av">
          <div class="secao__cab"><h2 id="t-av">O que dizem</h2>
            <a href="#/restaurante/${r.id}/avaliacoes">Ver todas</a></div>
          <blockquote class="citacao">“${ui().esc(av.texto)}” <cite>— ${ui().esc(av.autor)}, ${av.nota} de 5</cite></blockquote>
        </section>

        <div class="secao botoes-linha">
          <a class="btn btn-secundario" href="#/restaurante/${r.id}/cardapio">Ver cardápio</a>
          <button type="button" class="btn btn-secundario" id="comparar" aria-pressed="${comparando}">
            ${comparando ? "✓ Na comparação" : "Comparar"}</button>
        </div>`;
    },
    mount(params, query, raiz) {
      const b = raiz.querySelector("#comparar");
      if (!b) return;
      b.addEventListener("click", () => {
        const ativo = SABORE.estado.alternarComparar(params.id);
        b.setAttribute("aria-pressed", ativo);
        b.textContent = ativo ? "✓ Na comparação" : "Comparar";
        SABORE.router.anunciar(ativo ? "Adicionado à comparação. Veja em Favoritos, Comparar." : "Removido da comparação");
      });
    }
  });


  telaRestaurante({
    rota: "/restaurante/:id/cardapio", numero: 11, titulo: "Cardápio", aba: "/cardapio",
    conteudo: r => {
      const secoes = SABORE.dados.cardapioDe(r);
      return `<h2 class="sr-only">Cardápio</h2>
        <nav class="chips chips--rolagem" aria-label="Seções do cardápio">
          ${secoes.map((s, i) => `<button type="button" class="chip" data-ir="sec-${i}">${s.secao}</button>`).join("")}
        </nav>
        ${secoes.map((s, i) => `<section class="secao" id="sec-${i}" tabindex="-1">
          <h3>${s.secao}</h3>
          <ul class="cardapio">${s.itens.map(it => `<li class="prato">
            <div><strong>${ui().esc(it.nome)}</strong><p class="meta">${ui().esc(it.descricao)}</p></div>
            <span class="prato__preco">${ui().fmtReais(it.preco)}</span></li>`).join("")}</ul>
        </section>`).join("")}
        <p class="meta">Preços simulados para o protótipo.</p>`;
    },
    mount(params, query, raiz) {
      raiz.querySelectorAll("[data-ir]").forEach(a => a.addEventListener("click", e => {
        e.preventDefault();
        const alvo = raiz.querySelector("#" + a.dataset.ir);
        alvo.scrollIntoView({ behavior: "smooth", block: "start" }); alvo.focus({ preventScroll: true });
      }));
    }
  });


  telaRestaurante({
    rota: "/restaurante/:id/avaliacoes", numero: 12, titulo: "Avaliações", aba: "/avaliacoes",
    conteudo: r => {
      const lista = SABORE.dados.avaliacoesDe(r);
      const pesos = [5, 4, 3, 2, 1].map(n => Math.max(2, Math.round(100 - Math.abs(r.nota - n) * 45)));
      const total = pesos.reduce((a, b) => a + b, 0);
      return `
        <h2 class="sr-only">Avaliações</h2>
        <div class="resumo-nota">
          <p class="resumo-nota__num">${ui().fmtNota(r.nota)}<small> de 5</small></p>
          <p class="meta">${r.numAvaliacoes.toLocaleString("pt-BR")} avaliações</p>
        </div>
        <ul class="barras" aria-label="Distribuição das notas">
          ${[5, 4, 3, 2, 1].map((n, i) => { const pct = Math.round(pesos[i] / total * 100);
            return `<li><span>${n} ${n === 1 ? "estrela" : "estrelas"}</span><span class="barra" aria-hidden="true"><span style="width:${pct}%"></span></span><span>${pct}%</span></li>`; }).join("")}
        </ul>
        <ul class="comentarios">
          ${lista.map(a => `<li class="comentario">
            <p><strong>${ui().esc(a.autor)}</strong> · <span class="nota">${ui().icone("estrela")} ${a.nota}<span class="sr-only"> de 5</span></span></p>
            <p>${ui().esc(a.texto)}</p>
            <p class="meta">${new Date(a.data + "T12:00").toLocaleDateString("pt-BR")}</p></li>`).join("")}
        </ul>`;
    }
  });


  telaRestaurante({
    rota: "/restaurante/:id/acessibilidade", numero: 10, titulo: "Acessibilidade", aba: "/acessibilidade",
    conteudo: r => {
      const a = r.acessibilidade;
      return `
        <h2>Recursos de acessibilidade</h2>
        <ul class="lista-acess">
          ${sim(a.entrada, "Entrada sem degraus ou com rampa")}
          ${sim(a.banheiro, "Banheiro adaptado")}
          ${sim(a.cardapio, "Cardápio acessível (QR com leitor de tela ou braile)")}
          ${sim(a.vaga, "Vaga reservada para pessoa com deficiência")}
        </ul>
        ${a.observacao ? `<p class="aviso-info">${ui().esc(a.observacao)}</p>` : ""}
        <p class="meta">Informações enviadas pelo restaurante. Na dúvida, confirme por telefone:
          <a href="tel:${r.telefone.replace(/\D/g, "")}">${r.telefone}</a>.</p>
        <button type="button" class="btn btn-secundario btn-bloco" id="corrigir">Sugerir correção</button>`;
    },
    mount(params, query, raiz) {
      const b = raiz.querySelector("#corrigir");
      if (b) b.addEventListener("click", () => {
        b.disabled = true; b.textContent = "Obrigado! Vamos verificar.";
        SABORE.router.anunciar("Sugestão enviada. Obrigado!");
      });
    }
  });
})();
