import { AbstractApiClient } from "./api-client";

export class AuthApiClient extends AbstractApiClient<any> {
  protected endpoint = 'accounts';

  async login(data: any): Promise<{ success: boolean; detail?: string; error?: any }> {
    try {
      const res = await fetch(`${this.baseUrl}/${this.endpoint}/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        return { success: true, detail: result.detail };
      }
      return { success: false, detail: result.detail, error: result };
    } catch (error) {
      console.error(`Error logging in:`, error);
      return { success: false, error };
    }
  }

  async register(data: any): Promise<{ success: boolean; detail?: string; error?: any }> {
    try {
      const res = await fetch(`${this.baseUrl}/${this.endpoint}/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        return { success: true, detail: result.detail };
      }
      return { success: false, detail: result.detail, error: result };
    } catch (error) {
      console.error(`Error registering:`, error);
      return { success: false, error };
    }
  }
}

export const authApi = new AuthApiClient();
