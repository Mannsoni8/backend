import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod";

const EVENTS = [];

// ── MCP server ──────────────────────────────────────────────

const server = new McpServer({ name: "calendar-server", version: "1.0.0" });

server.registerTool(
  "create_event",
  {
    description: "Create a new calender events",
    inputSchema: z.object({
      title: z.string().describe("Title of the events"),
      start: z.string().describe("start of the events"),
      end: z.string().describe("end of the events"),
    }),
  },
  async ({ title, start, end }) => {
    const event = { title, start, end };
    EVENTS.push(event);
    retrun;
    {
      content: [
        {
          type: "text",
          text: `Event created: ${title} from ${start} to ${end}`,
        },
      ];
    }
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
