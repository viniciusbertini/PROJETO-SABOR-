const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/login",
  numero: 2,
  titulo: "Entrar",
  semAbas: true,

  render(params, query) {
    const ui = SABORE.ui;
    const cadastro = query.modo === "cadastro";
    return `
      <div class="tela tela--primeira">
        <div class="login-marca">
          <span class="login-marca__icone" aria-hidden="true">${ui.icone("talheres")}</span>
          <p class="login-marca__nome">Saborê</p>
        </div>
        <h1 class="centro">${cadastro ? "Criar conta" : "Entre ou crie sua conta"}</h1>

        <form id="form-login" novalidate>
          ${cadastro ? `
          <label class="rotulo" for="nome">Nome</label>
          <input class="campo" id="nome" autocomplete="given-name" aria-describedby="erro-nome">
          <p class="erro" id="erro-nome" hidden>Digite seu nome.</p>` : ""}

          <label class="rotulo" for="email">E-mail</label>
          <input class="campo" id="email" type="email" autocomplete="email" inputmode="email"
            placeholder="teste@email.com" aria-describedby="erro-email">
          <p class="erro" id="erro-email" hidden>Digite um e-mail válido, como teste@email.com.</p>

          <label class="rotulo" for="senha">Senha</label>
          <div class="senha-linha">
            <input class="campo" id="senha" type="password" autocomplete="${cadastro ? "new-password" : "current-password"}"
              aria-describedby="dica-senha erro-senha">
            <button type="button" class="btn-icone" id="ver-senha" aria-label="Mostrar senha" aria-pressed="false">${ui.icone("olho")}</button>
          </div>
          <p class="meta" id="dica-senha">Mínimo de 6 caracteres.</p>
          <p class="erro" id="erro-senha" hidden>A senha precisa ter pelo menos 6 caracteres.</p>

          <button type="submit" class="btn btn-primario btn-bloco secao--pouca">${cadastro ? "Criar conta" : "Entrar"}</button>
        </form>

        ${cadastro
          ? `<a class="btn btn-secundario btn-bloco secao--pouca" href="#/login">Já tenho conta</a>`
          : `<a class="btn btn-secundario btn-bloco secao--pouca" href="#/login?modo=cadastro">Cadastrar</a>`}

        <p class="divisor"><span>ou</span></p>
        <button type="button" class="btn btn-secundario btn-bloco" id="google">Continuar com Google</button>
        <p class="centro"><button type="button" class="link-toque" id="visitante">Entrar como visitante</button></p>
        <p class="meta centro">Protótipo acadêmico: nenhum dado é enviado.</p>
      </div>`;
  },

  mount(params, query, raiz) {
    const est = SABORE.estado;
    const cadastro = query.modo === "cadastro";
    const entrar = (nome, email) => {
      est.set("nome", nome || "");
      est.set("email", email || "");
      est.set("logado", true);
      SABORE.router.ir("/localizacao");
    };


    const senha = raiz.querySelector("#senha"), ver = raiz.querySelector("#ver-senha");
    ver.addEventListener("click", () => {
      const mostrando = senha.type === "text";
      senha.type = mostrando ? "password" : "text";
      ver.setAttribute("aria-pressed", String(!mostrando));
      ver.setAttribute("aria-label", mostrando ? "Mostrar senha" : "Ocultar senha");
    });

    const marcar = (campo, erro, invalido) => {
      campo.setAttribute("aria-invalid", String(invalido));
      raiz.querySelector(erro).hidden = !invalido;
      return invalido;
    };

    raiz.querySelector("#form-login").addEventListener("submit", e => {
      e.preventDefault();
      const email = raiz.querySelector("#email");
      const nome = raiz.querySelector("#nome");
      const erros = [
        nome && marcar(nome, "#erro-nome", !nome.value.trim()),
        marcar(email, "#erro-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())),
        marcar(senha, "#erro-senha", senha.value.length < 6)
      ];
      const primeiro = raiz.querySelector('[aria-invalid="true"]');
      
      if (erros.some(Boolean)) {
        primeiro.focus();
        SABORE.router.anunciar("Corrija os campos destacados");
      } else {
        const em = email.value.trim();
        entrar(cadastro ? nome.value.trim() : em.split("@")[0], em);
      }
    });

    raiz.querySelector("#google").addEventListener("click", () => entrar("", "conta.google@teste.com"));
    raiz.querySelector("#visitante").addEventListener("click", () => entrar("", ""));
  }
});
