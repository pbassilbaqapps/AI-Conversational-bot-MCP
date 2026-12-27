# AI Conversational Bot MCP

## 1. De que se trata el proyecto

Este proyecto es un servidor MCP para gestion de ordenes y usuarios, desarrollado con Node.js, TypeScript, Express y el SDK de Model Context Protocol.

Su objetivo es exponer herramientas MCP que pueden ser consumidas por un agente conversacional para consultar usuarios y para consultar y crear ordenes. El servidor publica un endpoint MCP en `/mcp` y un endpoint de salud en `/health`.

Herramientas disponibles:

- `get_order`: obtiene la informacion completa de una orden.
- `get_order_status`: obtiene solo el estado actual de una orden.
- `create_order`: crea una nueva orden para un cliente.
- `get_user`: obtiene la informacion completa de un usuario.

Actualmente los servicios usan datos simulados (`src/services/order.service.ts` y `src/services/user.service.ts`), por lo que no dependen todavia de una base de datos o API externa real.

## 2. Como se ejecuta

### Requisitos previos

- Node en la version indicada en `.nvmrc`: `v26.15.1` (el proyecto exige `>=20`).

No necesita Docker, base de datos ni API keys.

### Paso 1: instalar las dependencias

```bash
npm install
```

### Paso 2: configurar las variables de entorno

Crea un archivo `.env` tomando como referencia `.env.example`:

```env
PORT=3002
```

| Variable | Obligatoria | Valor por defecto | Para que sirve |
| --- | --- | --- | --- |
| `PORT` | No | `3002` | Puerto del servidor. |
| `MCP_ALLOWED_HOSTS` | No | `localhost,127.0.0.1` | Hosts desde los que se permite consumir el servidor, separados por coma. |
| `ORDERS_API_URL` | No | | El codigo todavia no la usa. |

### Paso 3: ejecutar el servidor

Modo desarrollo (con watch):

```bash
npm run dev
```

Sin modo watch:

```bash
npm start
```

Modo depuracion (tambien esta disponible la configuracion de VS Code en `.vscode/launch.json`):

```bash
npm run debug
```

Compilar TypeScript y ejecutar la version compilada:

```bash
npm run build
npm run start:compiled
```

Inspeccionar el servidor MCP con el inspector oficial:

```bash
npm run inspector
```

## 3. Que hay que tener en cuenta para ejecutarlo

- El archivo `.env` es opcional: todas las variables tienen un valor por defecto o no se usan todavia.
- El [proyecto del backend](https://github.com/pbassilbaqapps/AI-Conversational-bot-backend) tiene fija la URL `http://localhost:3002/mcp`. El servidor MCP debe estar levantado **antes** de iniciar el backend, y si se cambia `PORT` tambien hay que cambiar la URL alla.
- Las respuestas de ordenes y usuarios son simuladas; para usar datos reales hay que reemplazar la logica de los archivos en `src/services/`.

Endpoints principales:

- `ALL /mcp`: punto de entrada para clientes MCP.
- `GET /health`: valida que el servidor esta activo.

## 4. Flujo de archivos

Se lee de izquierda a derecha. Cada linea es una llamada de un archivo a otro.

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

| Archivo | Responsabilidad |
| --- | --- |
| `src/index.ts` | Punto de entrada: levanta el servidor HTTP y publica `/mcp` y `/health`. |
| `src/mcp/create-server.ts` | Crea el servidor MCP y registra las herramientas. |
| `src/tools/order/get-order.tool.ts` | Define la herramienta `get_order`. |
| `src/tools/order/get-order-status.tool.ts` | Define la herramienta `get_order_status`. |
| `src/tools/order/create-order.tool.ts` | Define la herramienta `create_order`. |
| `src/tools/user/get-user.tool.ts` | Define la herramienta `get_user`. |
| `src/services/order.service.ts` | Consulta y crea ordenes (datos simulados). |
| `src/services/user.service.ts` | Consulta usuarios (datos simulados). |
