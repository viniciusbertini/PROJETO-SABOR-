import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import parse from "html-react-parser";

const SABORE = window.SABORE;
const abas = [
  ["inicio", "/home", "casa", "Início"],
  ["busca", "/busca", "lupa", "Buscar"],
  ["favoritos", "/favoritos", "coracao", "Favoritos"],
  ["perfil", "/perfil", "usuario", "Perfil"],
];

function TabBar({ tela }) {
  if ("semAbas" in tela && tela.semAbas === true) {
    return null;
  } else {
    return <nav className="tabbar" aria-label="Navegação principal">
    {abas.map(([id, rota, icone, nome]) => <a key={id} href={`#${rota}`} data-aba={id} aria-current={tela.aba === id ? "page" : undefined}>
      {parse(SABORE.ui.icone(icone))} {nome}
    </a>)}
  </nav>;
  }
}

function Tela({ tela, params, query }) {
  const raiz = useRef(null);
  const [conteudo] = useState(() => parse(tela.render(params, query)));
  useLayoutEffect(() => {
    tela.mount?.(params, query, raiz.current);
  }, []);
  return <div className="pagina" ref={raiz}>{conteudo}</div>;
}

export default function App() {
  const [versao, setVersao] = useState(0);
  const principal = useRef(null);
  const primeira = useRef(true);
  const { caminho, query } = SABORE.router.lerHash();
  const { t, params } = SABORE.router.encontrar(caminho);
  useEffect(() => {
    const atualizar = () => setVersao(v => v + 1);
    window.addEventListener("hashchange", atualizar);
    window.addEventListener("sabore:recarregar", atualizar);
    return () => {
      window.removeEventListener("hashchange", atualizar);
      window.removeEventListener("sabore:recarregar", atualizar);
    };
  }, []);
  useLayoutEffect(() => {
    SABORE.aplicarPreferencias();
    document.title = `${t.titulo} — Saborê`;
    window.scrollTo(0, 0);
    if (!primeira.current) principal.current.focus();
    primeira.current = false;
  }, [versao]);
  return <>
    <button type="button" className="pular-link" onClick={() => principal.current.focus()}>Pular para o conteúdo</button>
    <div className="app">
      <main id="app" tabIndex={-1} ref={principal}>
        <Tela key={`${versao}:${caminho}`} tela={t} params={params} query={query} />
      </main>
      <TabBar tela={t} />
      <div id="aviso" className="sr-only" role="status" aria-live="polite" />
    </div>
  </>;
}
