# Basement Sessions

Um clube virtual em pixel art que nunca fecha: a pessoa abre o link, entra com um apelido, anda pela sala, conversa e ouve a mesma música que todo mundo, ao mesmo tempo.

Por enquanto o repositório tem só a fundação: uma página inicial no web e um endpoint de saúde no server.

## Requisitos

- Node.js 24
- pnpm, ativado pelo Corepack (a versão está fixada no `package.json`)

## Como rodar do zero

Na raiz do projeto:

```sh
corepack enable pnpm
pnpm install
pnpm dev
```

| O quê          | Endereço                     |
| -------------- | ---------------------------- |
| web            | http://localhost:5173        |
| saúde (server) | http://localhost:3000/health |

Para parar, `Ctrl+C`.

## Comandos (na raiz)

| Comando                     | O que faz                                        |
| --------------------------- | ------------------------------------------------ |
| `pnpm dev`                  | sobe web e server juntos e recompila o shared    |
| `pnpm dev:web`              | só o web                                         |
| `pnpm dev:server`           | só o server                                      |
| `pnpm build`                | gera o `dist` de todos os pacotes                |
| `pnpm lint`                 | procura erros (rode `pnpm build` antes, uma vez) |
| `pnpm format`               | arruma a formatação                              |
| `pnpm format:check`         | só confere a formatação                          |
| `pnpm --filter server test` | testes do server                                 |

## Estrutura

```
apps/
  web/       React + TypeScript (Vite): o que o visitante vê
  server/    NestJS
packages/
  shared/    o que web e server usam em comum (@basement/shared)
design/      identidade visual
```

O `shared` é a fonte de verdade dos dois lados: web e server importam de `@basement/shared`, e o que é usado é o `dist` compilado dele. Se o server não perceber uma mudança no shared, reinicie o `pnpm dev`.

As configurações de ESLint, Prettier e TypeScript (`tsconfig.base.json`) ficam na raiz.
