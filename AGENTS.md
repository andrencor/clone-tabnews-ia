# AGENTS.md

Guia para agentes de IA que trabalham neste repositório.

## Projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido para o [curso.dev](https://curso.dev) com o uso de agentes de IA.

## Stack

- Next.js com **App Router** (versão fixa no `package.json`)
- React

## Comandos

```bash
npm install           # instala as dependências
npm run dev           # servidor de desenvolvimento em http://localhost:3000
npm run build         # build de produção
npm run start         # serve o build de produção
npm test              # sobe o Postgres, faz o build e roda os testes de integração (Vitest)
npm run lint          # verifica o código com o ESLint
npm run format        # formata os arquivos com o Prettier
npm run format:check  # verifica a formatação sem alterar os arquivos
npm run services:up   # sobe o Postgres local (Docker) definido em infra/compose.yaml
npm run services:stop # para o container do Postgres
npm run services:down # remove o container do Postgres
```

As credenciais do banco local ficam em `.env.development`.

## Convenções

- Rotas seguem o App Router: `app/<rota>/page.js`, com o layout raiz em `app/layout.js`. Rotas de API ficam em `app/api/<versão>/<rota>/route.js`.
- O acesso ao banco passa pelo módulo `infra/database.js`.
- **Toda rota precisa de um teste e2e** em `tests/integration/`, espelhando o caminho da rota (ex.: `tests/integration/api/v1/status/get.test.js`). O teste deve fazer requisições HTTP reais ao servidor Next.js iniciado pelo `tests/global-setup.js` e usar o banco Postgres de verdade (sem mocks do servidor ou do banco).
- O texto do projeto (commits, README) é em português.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check` e garanta que passam sem erros.
