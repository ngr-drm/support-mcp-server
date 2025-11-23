import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { SupportService } from '../../application/services/SupportService.js';

export class SupportToolsController {
  constructor(private server: McpServer, private supportService: SupportService) {
    this.registerTools();
  }

  private registerTools(): void {
    this.registerGetCasesToolHandler();
  }

  private registerGetCasesToolHandler(): void {
    this.server.tool('get-cases', 'Get support cases from BX API', async () => {
      const casesText = await this.supportService.getAllCases();

      return {
        content: [
          {
            type: 'text',
            text: casesText,
          },
        ],
      };
    });
  }
}
