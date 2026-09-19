import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";

import { userService } from "../../services/user.service.js";

const inputSchema = z.object({
  userId: z
    .string()
    .min(1)
    .describe("Unique identifier of the user"),
});

export function registerGetUserTool(server: McpServer): void {
  server.registerTool(
    "get_user",
    {
      title: "Get User",
      description: `
Returns the complete information for a customer.

Use this tool when you need detailed information about
a specific user and you already know its user ID.
      `.trim(),
      inputSchema,
    },
    async ({ userId }) => {
      try {
        const user = await userService.getUser(userId);

        if (!user) {
          return {
            content: [
              {
                type: "text",
                text: `Usuario ${userId} no fue encontrado.`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(user, null, 2),
            },
          ],
        };
      } catch (error) {
        console.error("get_user failed", error);

        return {
          content: [
            {
              type: "text",
              text: "No puedo traer al usuario.",
            },
          ],
          isError: true,
        };
      }
    },
  );
}
