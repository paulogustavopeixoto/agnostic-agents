const { MCPDiscoveryLoader } = require('@agnostic-agents/connectors');
const { ToolRegistry } = require('@agnostic-agents/connectors');

(async () => {
  const registry = new ToolRegistry();

  const { tools } = await MCPDiscoveryLoader.load({
    endpoint: 'https://my-mcp-server.com',
    apiKey: process.env.MCP_API_KEY,
    serviceName: 'myMcp',
  });

  registry.register({ tools });

  const agent = new Agent(adapter, { tools: registry });
})();