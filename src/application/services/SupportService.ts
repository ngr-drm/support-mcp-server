import { BXApiService } from '../../infrastructure/services/BXApiService.js';

export class SupportService {
  constructor(private apiService: BXApiService) {}

  async getAllCases(): Promise<string> {
    const cases = await this.apiService.fetchCases();

    if (!cases) {
      return 'Failed to retrieve cases data';
    }

    const casesStr = this.formatCases(cases);

    return `active cases: ${casesStr}`;
  }

  private formatCases(cases: any): string {
    if (Array.isArray(cases)) {
      // array of primitives (strings/numbers)
      if (cases.every((c) => c === null || typeof c !== 'object')) {
        return cases.join(', ');
      }
      // array of objects: pretty-print each item on its own line
      return cases.map((c) => JSON.stringify(c, null, 2)).join('\n');
    }

    if (cases && typeof cases === 'object') {
      return JSON.stringify(cases, null, 2);
    }

    return String(cases);
  }
}
