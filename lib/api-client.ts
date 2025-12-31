export abstract class AbstractApiClient<T> {
  protected baseUrl: string = 'http://127.0.0.1:8000/api';
  protected abstract endpoint: string;

  protected get fullUrl(): string {
    return `${this.baseUrl}/${this.endpoint}/`;
  }

  async getAll(): Promise<T[]> {
    try {
      const res = await fetch(this.fullUrl, { cache: 'no-store' });
      if (!res.ok) return [];
      return await res.json();
    } catch (error) {
      console.error(`Error fetching all from ${this.endpoint}:`, error);
      return [];
    }
  }

  async getById(id: number | string): Promise<T | null> {
    try {
      const res = await fetch(`${this.fullUrl}${id}/`, { cache: 'no-store' });
      if (!res.ok) return null;
      return await res.json();
    } catch (error) {
      console.error(`Error fetching ${id} from ${this.endpoint}:`, error);
      return null;
    }
  }

  async create(data: Partial<T>): Promise<{ success: boolean; data?: T; error?: any }> {
    try {
      const res = await fetch(this.fullUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        return { success: true, data: result };
      }
      return { success: false, error: result };
    } catch (error) {
      console.error(`Error creating in ${this.endpoint}:`, error);
      return { success: false, error };
    }
  }

  async update(id: number | string, data: Partial<T>): Promise<{ success: boolean; data?: T; error?: any }> {
    try {
      const res = await fetch(`${this.fullUrl}${id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        return { success: true, data: result };
      }
      return { success: false, error: result };
    } catch (error) {
      console.error(`Error updating ${id} in ${this.endpoint}:`, error);
      return { success: false, error };
    }
  }

  async delete(id: number | string): Promise<boolean> {
    try {
      const res = await fetch(`${this.fullUrl}${id}/`, { method: 'DELETE' });
      return res.ok;
    } catch (error) {
      console.error(`Error deleting ${id} in ${this.endpoint}:`, error);
      return false;
    }
  }
}
