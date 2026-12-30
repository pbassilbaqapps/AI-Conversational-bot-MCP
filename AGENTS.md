# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, Codex, Cursor, Copilot and others) when working with code in this repository.

## Git workflow and project rules (mandatory)

Read and follow [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md) before changing anything. In short: never commit or push to `main`, do every change on a new branch, and open a PR to `main` only when the developer in charge authorizes it.

## Project

Node + TypeScript MCP server for a store chatbot (orders and users), built on the Model Context Protocol SDK and Express. It is consumed by the [backend](https://github.com/pbassilbaqapps/AI-Conversational-bot-backend). Code comments are in Spanish; follow that. The README is in English. Commit messages can be written in either English or Spanish.

## Commands

```bash
npm install
npm run dev              # tsx watch src/index.ts
npm start                # same, without watch
npm run debug            # with --inspect (also a VS Code config in .vscode/launch.json)
npm run build            # tsc -> dist/
npm run start:compiled
npm run inspector        # MCP Inspector, to try the tools
npx tsc --noEmit         # type-check only
```

There is no test suite or linter (`npm test` is a stub that exits 1), so the type-check is the only automated verification.

Node version is pinned in `.nvmrc`. `.env` is optional; see `.env.example`.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing code: it covers how the server runs with the backend, the request flow, the tools, the services and the environment variables. Keep it up to date when any of that changes.

`README.md` documents the tools, environment variables and file-flow diagram; update it when changing any of them.
