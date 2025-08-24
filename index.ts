import axios from 'axios';

// Direct HTTP client for Zammad API
class ZammadHTTPClient {
  private baseURL: string;
  private token: string;

  constructor() {
    // Use ZAMMAD_HOST if available, otherwise use a default or throw error
    this.baseURL = process.env.ZAMMAD_HOST || 'https://your-zammad-instance.com';
    this.token = process.env.ZAMMAD_ACCESS_TOKEN as string;
    
    // Validate required environment variables
    if (!this.token) {
      throw new Error('ZAMMAD_ACCESS_TOKEN environment variable is required');
    }
    
    if (!this.baseURL || this.baseURL === 'https://your-zammad-instance.com') {
      throw new Error('ZAMMAD_HOST environment variable is required. Please set your Zammad instance URL.');
    }
  }

  private getHeaders() {
    // Zammad typically uses "Token token=YOUR_TOKEN" format
    return {
      'Content-Type': 'application/json',
      'Authorization': `Token token=${this.token}`
    };
  }

  async createTicket(ticketData: any) {
    try {
      const response = await axios.post(
        `${this.baseURL}/api/v1/tickets`,
        ticketData,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error: any) {
      throw error;
    }
  }

  async getTickets(params?: any) {
    try {
      const response = await axios.get(
        `${this.baseURL}/api/v1/tickets`,
        { 
          headers: this.getHeaders(),
          params 
        }
      );
      return response.data;
    } catch (error: any) {
      console.error('Zammad API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async getTicket(id: number) {
    try {
      const response = await axios.get(
        `${this.baseURL}/api/v1/tickets/${id}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error: any) {
      console.error('Zammad API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async updateTicket(id: number, ticketData: any) {
    try {
      const response = await axios.put(
        `${this.baseURL}/api/v1/tickets/${id}`,
        ticketData,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error: any) {
      console.error('Zammad API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async deleteTicket(id: number) {
    try {
      const response = await axios.delete(
        `${this.baseURL}/api/v1/tickets/${id}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error: any) {
      console.error('Zammad API Error:', error.response?.data || error.message);
      throw error;
    }
  }
}

// Singleton instance
let client: ZammadHTTPClient | null = null;

function getZammadClient() {
  if (!client) {
    client = new ZammadHTTPClient();
  }
  return client;
}

export default getZammadClient;
export { ZammadHTTPClient }; 