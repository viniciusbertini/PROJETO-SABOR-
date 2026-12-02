const SABORE = window.SABORE ||= {};

window.SABORE = window.SABORE || {};

SABORE.estado = (function () {
  const CHAVE = "sabore-v1";
  const padrao = {
    nome: "",                
    local: "Centro",         
    preferencias: [],        
    favoritos: [],            
    buscasRecentes: [],       
    filtros: {},              
    ordem: "relevancia",
    comparar: [],             
    escolhido: null,          
    feedbacks: [],            
    logado: false,            
    email: "",               
    notificacoes: true,       
    textoMaior: false,        
    altoContraste: false      
  };

  let dados;
  try { dados = Object.assign({}, padrao, JSON.parse(localStorage.getItem(CHAVE) || "{}")); }
  catch (e) { dados = Object.assign({}, padrao); }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) }
  }

  return {
    get(campo) { return dados[campo]; },
    set(campo, valor) { dados[campo] = valor; salvar(); },

    ehFavorito(id) { return dados.favoritos.includes(Number(id)); },
    alternarFavorito(id) {
      id = Number(id);
      dados.favoritos = this.ehFavorito(id)
        ? dados.favoritos.filter(f => f !== id)
        : dados.favoritos.concat(id);
      salvar();
      return this.ehFavorito(id);
    },

    registrarBusca(texto) {
      texto = (texto || "").trim();
      if (!texto) return;
      dados.buscasRecentes = [texto].concat(dados.buscasRecentes.filter(b => b !== texto)).slice(0, 5);
      salvar();
    },

    alternarComparar(id) {
      id = Number(id);
      const lista = dados.comparar.includes(id)
        ? dados.comparar.filter(c => c !== id)
        : dados.comparar.concat(id).slice(-3);  
      dados.comparar = lista; salvar();
      return lista.includes(id);
    },

    limpar() { dados = Object.assign({}, padrao); salvar(); }
  };
})();
