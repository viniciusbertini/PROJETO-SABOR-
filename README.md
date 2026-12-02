# Saborê — React + Vite ⚛️

Nesta etapa do projeto, trabalhamos na adaptação do Saborê para React, utilizando o Vite como ferramenta de desenvolvimento.

A proposta foi aproveitar o protótipo que já tínhamos desenvolvido anteriormente e adaptá-lo para uma nova estrutura, mantendo as funcionalidades e a navegação das 20 telas originais.

## 🚀 Como executar o projeto

Para rodar o projeto no computador, é necessário ter o **Node.js 22** ou uma versão compatível com o Vite 6 instalada.

Depois, abra a pasta do projeto no VS Code e execute os seguintes comandos no terminal:

**1. Instalar as dependências:**

```bash
npm install
```

**2. Iniciar o projeto:**

```bash
npm run dev
```

Após executar os comandos, o terminal apresentará um endereço local para acessar o aplicativo. Normalmente, será:

http://localhost:5173

**Para gerar a versão de produção:**

```bash
npm run build
```

**Para visualizar a versão gerada:**

```bash
npm run preview
```

## 📁 Organização dos arquivos

Nesta versão, os arquivos foram reorganizados para trabalhar com React, mantendo boa parte da estrutura que já existia no protótipo anterior.

- `src/App.jsx`: responsável pela estrutura principal, navegação entre telas e barra de navegação.
- `src/main.jsx`: arquivo que inicia a aplicação React.
- `src/legado/screens/`: contém as 20 telas originais do projeto, organizadas em 16 arquivos.
- `src/legado/`: reúne os dados, funções, armazenamento local e configuração das rotas.
- `src/css/`: contém os estilos utilizados no protótipo
