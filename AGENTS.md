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
npm test              # faz o build e roda os testes de integração (Vitest)
npm run lint          # verifica o código com o ESLint
npm run format        # formata os arquivos com o Prettier
npm run format:check  # verifica a formatação sem alterar os arquivos
```

## Convenções

- Rotas seguem o App Router: `app/<rota>/page.js`, com o layout raiz em `app/layout.js`.
- O texto do projeto (commits, README) é em português.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check` e garanta que passam sem erros.
