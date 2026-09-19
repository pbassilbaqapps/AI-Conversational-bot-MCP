import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";

import { orderService } from "../../services/order.service.js";

const inputSchema = z.object({
  customerId: z
    .string()
    .min(1)
    .describe("ID of the customer creating the order"),

  products: z
    .array(
      z.object({
        productId: z
          .string()
          .min(1)
          .describe("Product identifier"),

        quantity: z
          .number()
          .int()
          .positive()
          .describe("Number of units requested"),
      }),
    )
    .min(1),
});

export function registerCreateOrderTool(server: McpServer): void {
  server.registerTool(
    "create_order",
    {
      title: "Create Order",
      description: `
Creates a new customer order.

Use this tool only when the customer explicitly wants
to create an order.

You must know the customer ID and at least one product
before invoking this tool.
      `.trim(),
      inputSchema,
    },
    async ({ customerId, products }) => {
      try {
        const order = await orderService.createOrder({
          customerId,
          products,
        });

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(order, null, 2),
            },
          ],
        };
      } catch (error) {
        console.error("create_order failed", error);

        return {
          content: [
            {
              type: "text",
              text: "Unable to create the order.",
            },
          ],
          isError: true,
        };
      }
    },
  );
}
