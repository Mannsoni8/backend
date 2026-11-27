import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";

const adapter = new MCPAdapter({
  servers: {
    // Local server: adapter spawns it as a child process (stdio)
    calendar: {
      command: "node",
      args: ["../server.js"],
    },
  },
});

const tools = await adapter.listTools();
console.log(tools);

const agent = createAgent({
  model,
  tools: [...tools],
});
