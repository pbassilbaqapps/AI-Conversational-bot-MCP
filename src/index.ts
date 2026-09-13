import 'dotenv/config';
import {
  createMcpExpressApp,
} from "@modelcontextprotocol/express";

import {
  toNodeHandler,
} from "@modelcontextprotocol/node";

import {
  createMcpHandler,
} from "@modelcontextprotocol/server";
import { createOrdersMcpServer } from './mcp/create-server';


const SOCKET_PORT = 3002;
const port = Number(process.env.PORT) || SOCKET_PORT;

// Centraliza la configuracion que viene del entorno para que sea facil
// ubicar que valores necesita el servidor al iniciar.
const env = {
  port,
  ordersApiUrl: process.env.ORDERS_API_URL ?? "",
  allowedHosts: (
    process.env.MCP_ALLOWED_HOSTS ?? "localhost,127.0.0.1"
  )
    .split(",")
    .map((host) => host.trim())
    .filter(Boolean),
}

// Crea un servidor MCP nuevo para cada sesion o conexion entrante.
// Esto mantiene aislado el estado que pueda vivir dentro del servidor MCP.
const mcpHandler = createMcpHandler(() => {
  return createOrdersMcpServer();
});

// Adapta el handler MCP al formato esperado por Node/Express.
const nodeHandler = toNodeHandler(mcpHandler);

// Expone la aplicacion HTTP que recibira las peticiones MCP.
// allowedHosts limita desde que hosts se permite consumir el servidor.
const app = createMcpExpressApp({
  host: "0.0.0.0",
  allowedHosts: env.allowedHosts,
});

// Endpoint simple para verificar que el proceso esta vivo.
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "orders-mcp",
    version: "1.0.0",
  });
});

// Punto de entrada principal para clientes MCP.
// Todas las solicitudes MCP pasan por el handler adaptado a Node.
app.all(
  "/mcp",
  (req, res) => {
    void nodeHandler(
      req,
      res,
      req.body,
    );
  },
);

// Inicia el servidor HTTP y muestra las URLs utiles para desarrollo local.
const httpServer = app.listen(
  env.port,
  "0.0.0.0",
  () => {
    console.log(`
      ========================================

      Orders MCP Server

      MCP: http://localhost:${env.port}/mcp
      Health: GET http://localhost:${env.port}/health

      ========================================
    `);
  },
);

// Cierra el servidor HTTP antes de finalizar el proceso para evitar
// cortar conexiones activas de forma abrupta.
function shutdown(signal: string) {
  console.log(
    `Received ${signal}. Shutting down...`,
  );

  httpServer.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
}

// Atiende senales comunes de apagado, tanto en despliegues como en consola local.
process.on("SIGTERM", () =>
  shutdown("SIGTERM"),
);

process.on("SIGINT", () =>
  shutdown("SIGINT"),
);
