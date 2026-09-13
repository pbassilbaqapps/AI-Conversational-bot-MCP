import { McpServer } from "@modelcontextprotocol/server";

import { registerCreateOrderTool } from "../tools/create-order.tool";
import { registerGetOrderStatusTool } from "../tools/get-order-status.tool";
import { registerGetOrderTool } from "../tools/get-order.tool";

export function createOrdersMcpServer(): McpServer {
  const server = new McpServer({
    name: "orders-mcp",
    version: "1.0.0",
  });

  registerGetOrderTool(server);
  registerGetOrderStatusTool(server);
  registerCreateOrderTool(server);

  return server;
}
