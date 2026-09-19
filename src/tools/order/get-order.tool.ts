import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";

import { orderService } from "../../services/order.service.js";

const inputSchema = z.object({
  orderId: z
    .string()
    .min(1)
    .describe("Unique identifier of the order"),
});

export function registerGetOrderTool(server: McpServer): void {
  server.registerTool(
    "get_order",
    {
      title: "Get Order",
      description: `
Returns the complete information for a customer order.

Use this tool when you need detailed information about
a specific order and you already know its order ID.
      `.trim(),
      inputSchema,
    },
    async ({ orderId }) => {
      try {
        const order = await orderService.getOrder(orderId);

        if (!order) {
          return {
            content: [
              {
                type: "text",
                text: `Order ${orderId} was not found.`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(order, null, 2),
            },
          ],
        };
      } catch (error) {
        console.error("get_order failed", error);

        return {
          content: [
            {
              type: "text",
              text: "Unable to retrieve the order.",
            },
          ],
          isError: true,
        };
      }
    },
  );
}
