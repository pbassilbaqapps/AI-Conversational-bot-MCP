import { McpServer } from "@modelcontextprotocol/server";

import { registerCreateOrderTool } from "../tools/order/create-order.tool";
import { registerGetOrderStatusTool } from "../tools/order/get-order-status.tool";
import { registerGetOrderTool } from "../tools/order/get-order.tool";
import { registerGetUserTool } from "../tools/user/get-user.tool";

export function createOrdersMcpServer(): McpServer {
  const server = new McpServer({
    name: "orders-mcp",
    version: "1.0.0",
  });

  registerGetOrderTool(server);
  registerGetOrderStatusTool(server);
  registerCreateOrderTool(server);
  registerGetUserTool(server);

  return server;
}
