# Better Auth Study Project

Este é um projeto de estudos para explorar a integração entre **Better Auth**, **Elysia**, **Drizzle** e **Bun** em uma aplicação web simples com autenticação e banco de dados.

## Tecnologias

- **[Better Auth](https://www.better-auth.com/)**: Biblioteca para autenticação (login, sessões, etc.).
- **[Elysia](https://elysiajs.com/)**: Framework web rápido e moderno para Node.js/TypeScript.
- **[Drizzle](https://orm.drizzle.team/)**: ORM leve para consultas ao banco de dados.
- **[Bun](https://bun.sh/)**: Runtime JavaScript/TypeScript rápido e compatível com Node.js.

## Como Funciona

- **Autenticação**: Better Auth gerencia login/senha, sessões e proteção de rotas via plugin Elysia.
- **Servidor**: Elysia monta o servidor HTTP, integra OpenAPI para docs e usa o plugin Better Auth para macros de auth.
- **Banco**: Drizzle conecta ao PostgreSQL, gerenciando schemas e migrações.
- **Execução**: Bun roda o projeto, com suporte a hot-reload e hashing de senhas.

## Como Rodar

1. Instale dependências: `bun install`
2. Configure `.env` com `DATABASE_URL`, `BETTER_AUTH_SECRET` e `BETTER_AUTH_URL`. Copia e cola do .env.example para o .env na raiz
3. Inicie o PostgreSQL via Docker: `docker-compose up -d`
4. Gere migrações (se houver mudanças no schema): `bun run db:generate`
5. Aplique migrações: `bun run db:migrate`
6. Rode o servidor: `bun run dev`
7. Acesse: `http://localhost:3000` (docs OpenAPI em `/openapi`)

## Estrutura (bem simplificado à fins de estudokkkk)

- `src/auth.ts`: Configuração do Better Auth.
- `src/http/plugins/better-auth.ts`: Plugin Elysia para auth.
- `src/index.ts`: Servidor principal com rotas.
- `src/database/`: Schemas e cliente Drizzle.
