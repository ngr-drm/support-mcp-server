import { CasesResponse } from '../../domain/models/Cases.js';

export class BXApiService {
  private readonly API_BASE = 'http://localhost:3000';
  private readonly USER_AGENT = 'bx-app/1.0';

  private async makeRequest<T>(endpoint: string): Promise<T | null> {
    const url = `${this.API_BASE}${endpoint}`;
    const headers = {
      'User-Agent': this.USER_AGENT,
      Accept: 'application/api+json',
    };

    try {
      const response = await fetch(url, { headers });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return (await response.json()) as T;
    } catch (error) {
      console.error('Error making BX request:', error);
      return null;
    }
  }

  async fetchCases(): Promise<[CasesResponse] | null> {
    return this.makeRequest<[CasesResponse]>(`/cases`);
  }
}
