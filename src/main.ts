import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { SupportToolsController } from './interface/controllers/SupportToolsController.js';
import { BXApiService } from './infrastructure/services/BXApiService.js';
import { SupportService } from './application/services/SupportService.js';

async function main() {
  const server = new McpServer({
    name: 'support',
    version: '1.0.0',
    capabilities: {
      resources: {},
      tools: {},
    },
  });

  const bexApiService = new BXApiService();
  const supportService = new SupportService(bexApiService);

  new SupportToolsController(server, supportService);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('SUPPORT MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
