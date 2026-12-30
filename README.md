# AI Conversational Bot MCP

## 1. What the project is about

This project is an MCP server for order and user management, built with Node.js, TypeScript, Express and the Model Context Protocol SDK.

Its goal is to expose MCP tools that a conversational agent can use to look up users and to look up and create orders. The server publishes an MCP endpoint at `/mcp` and a health endpoint at `/health`.

Available tools:

- `get_order`: gets the full information of an order.
- `get_order_status`: gets only the current status of an order.
- `create_order`: creates a new order for a customer.
- `get_user`: gets the full information of a user.

The services currently use mock data (`src/services/order.service.ts` and `src/services/user.service.ts`), so they do not depend on a real database or external API yet.

## 2. How to run it

### Prerequisites

- Node in the version specified in `.nvmrc`: `v26.15.1` (the project requires `>=20`).

It does not need Docker, a database or API keys.

### Step 1: install the dependencies

```bash
npm install
```

### Step 2: configure the environment variables

Create a `.env` file using `.env.example` as a reference:

```env
PORT=3002
```

| Variable | Required | Default value | What it is for |
| --- | --- | --- | --- |
| `PORT` | No | `3002` | Server port. |
| `MCP_ALLOWED_HOSTS` | No | `localhost,127.0.0.1` | Comma-separated hosts allowed to use the server. |
| `ORDERS_API_URL` | No | | The code does not use it yet. |

### Step 3: run the server

Development mode (with watch):

```bash
npm run dev
```

Without watch mode:

```bash
npm start
```

Debug mode (the VS Code configuration in `.vscode/launch.json` is also available):

```bash
npm run debug
```

Compile TypeScript and run the compiled version:

```bash
npm run build
npm run start:compiled
```

Inspect the MCP server with the official inspector:

```bash
npm run inspector
```

## 3. What to keep in mind when running it

- The `.env` file is optional: all variables have a default value or are not used yet.
- The [backend project](https://github.com/pbassilbaqapps/AI-Conversational-bot-backend) has the URL `http://localhost:3002/mcp` hardcoded. The MCP server must be running **before** starting the backend, and if `PORT` is changed, the URL must be changed there too.
- Order and user responses are mocked; to use real data, the logic of the files in `src/services/` must be replaced.

Main endpoints:

- `ALL /mcp`: entry point for MCP clients.
- `GET /health`: checks that the server is up.

## 4. File flow

Read it from left to right. Each line is a call from one file to another.

```mermaid
flowchart LR
    index["index.ts"] --> server["create-server.ts"]

    server --> getOrder["get-order.tool.ts"]
    server --> getStatus["get-order-status.tool.ts"]
    server --> createOrder["create-order.tool.ts"]
    server --> getUser["get-user.tool.ts"]

    getOrder --> orderSvc["order.service.ts"]
    getStatus --> orderSvc
    createOrder --> orderSvc
    getUser --> userSvc["user.service.ts"]
```

| File | Responsibility |
| --- | --- |
| `src/index.ts` | Entry point: starts the HTTP server and publishes `/mcp` and `/health`. |
| `src/mcp/create-server.ts` | Creates the MCP server and registers the tools. |
| `src/tools/order/get-order.tool.ts` | Defines the `get_order` tool. |
| `src/tools/order/get-order-status.tool.ts` | Defines the `get_order_status` tool. |
| `src/tools/order/create-order.tool.ts` | Defines the `create_order` tool. |
| `src/tools/user/get-user.tool.ts` | Defines the `get_user` tool. |
| `src/services/order.service.ts` | Looks up and creates orders (mock data). |
| `src/services/user.service.ts` | Looks up users (mock data). |
