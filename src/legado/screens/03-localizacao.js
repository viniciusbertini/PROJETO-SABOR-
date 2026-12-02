const SABORE = window.SABORE ||= {};

SABORE.router.tela({
  rota: "/localizacao",
  numero: 3,
  titulo: "Sua localização",
  semAbas: true,

  render() {
    const ui = SABORE.ui;
    const atual = SABORE.estado.get("local");
    return `
      ${ui.topo("Onde você está?")}
      <div class="tela">
        <p>Usamos sua localização só para mostrar restaurantes perto de você.</p>
        <button type="button" class="btn btn-primario btn-bloco" id="usar-local">
          ${ui.icone("pin")} Usar minha localização atual</button>

        <form id="form-local" class="secao">
          <fieldset class="grupo">
            <legend>Ou escolha uma região</legend>
            <div class="chips">
              ${SABORE.REGIOES.map(r => ui.opcao("radio", "regiao", r, r, r === atual)).join("")}
            </div>
          </fieldset>

          <label class="rotulo" for="endereco">Ou digite um endereço ou bairro</label>
          <input class="campo" id="endereco" name="endereco" autocomplete="street-address" placeholder="Ex.: Rua das Flores, Centro">

          <button type="submit" class="btn btn-secundario btn-bloco">Confirmar local</button>
        </form>
      </div>`;
  },

  mount(params, query, raiz) {
    const concluir = local => {
      SABORE.estado.set("local", local);
      SABORE.estado.set("logado", true);
      SABORE.router.ir("/home");
    };
    raiz.querySelector("#usar-local").addEventListener("click", () => concluir("Sua localização atual"));
    raiz.querySelector("#form-local").addEventListener("submit", e => {
      e.preventDefault();
      const digitado = raiz.querySelector("#endereco").value.trim();
      const regiao = raiz.querySelector('input[name="regiao"]:checked');
      concluir(digitado || (regiao ? regiao.value : "Centro"));
    });
  }
});
