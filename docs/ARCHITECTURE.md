# Architecture

## Running end to end

The server listens on `http://localhost:3002/mcp` and must be running **before** the [backend](https://github.com/pbassilbaqapps/AI-Conversational-bot-backend) starts. The backend hardcodes that URL in its `src/MCPs/DefaultMCPClient.ts`, so changing the port requires changing it there too.

## Components

Request flow: `src/index.ts` (Express: `ALL /mcp`, `GET /health`) -> `createOrdersMcpServer()` in `src/mcp/create-server.ts` -> a tool in `src/tools/` -> a service in `src/services/`.

- **Server instances:** the MCP handler calls `createOrdersMcpServer()` to build a new server, so do not keep state inside it.
- **Tools:** one file per tool, in `src/tools/order/` (`get_order`, `get_order_status`, `create_order`) and `src/tools/user/` (`get_user`). Each file exports a `register...Tool(server)` function with a Zod input schema, and returns text content, with `isError: true` on failure.
- **Adding a tool:** create its file under `src/tools/`, register it in `src/mcp/create-server.ts`, and update the README.
- **Services:** `orderService` and `userService` return mock data; there is no database or external API yet.
- **Contract with the backend:** the backend agent prompts (`src/constants/agents.ts` in that repository) describe these tools by name, so keep them in step when a tool is added, renamed or changed.

## Environment variables

`src/index.ts` reads them; all are optional.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3002` | Server port. |
| `MCP_ALLOWED_HOSTS` | `localhost,127.0.0.1` | Comma-separated hosts allowed to use the server. |
| `ORDERS_API_URL` | empty | Read but not used yet. |
