import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";

import { orderService } from "../../services/order.service.js";

const inputSchema = z.object({
  orderId: z
    .string()
    .min(1)
    .describe(
      "The order ID for which the status should be retrieved",
    ),
});

export function registerGetOrderStatusTool(server: McpServer): void {
  server.registerTool(
    "get_order_status",
    {
      title: "Get Order Status",
      description: `
Returns only the current status of an order.

Use this tool when the user wants to know whether an
order is pending, processing, shipped, delivered or cancelled.

Prefer this tool over get_order if only the status is needed.
      `.trim(),
      inputSchema,
    },
    async ({ orderId }) => {
      try {
        const status = await orderService.getOrderStatus(orderId);

        if (!status) {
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
              text: JSON.stringify({
                orderId,
                status,
              }),
            },
          ],
        };
      } catch (error) {
        console.error("get_order_status failed", error);

        return {
          content: [
            {
              type: "text",
              text: "Unable to retrieve order status.",
            },
          ],
          isError: true,
        };
      }
    },
  );
}
