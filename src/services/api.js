import axios from 'axios';

const API_BASE_URL = 'https://api.prod.app.kyxstart.ai/v2';

class ApiService {
  constructor() {
    this.token = null;
    this.tokenExpiry = null;
  }

  async getToken() {
    // Check if we have a valid token
    if (this.token && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.token;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/token`, {
        tenantName: process.env.REACT_APP_TENANT_NAME,
        clientId: process.env.REACT_APP_CLIENT_ID,
        clientSecret: process.env.REACT_APP_CLIENT_SECRET
      });

      this.token = response.data.access_token;
      // Set token expiry to 15 minutes (900 seconds) from now
      this.tokenExpiry = Date.now() + (response.data.expires_in * 1000);
      
      return this.token;
    } catch (error) {
      console.error('Error getting token:', error);
      throw error;
    }
  }

  async makeAuthenticatedRequest(method, endpoint, data = null) {
    try {
      const token = await this.getToken();
      
      const config = {
        method,
        url: `${API_BASE_URL}${endpoint}`,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      if (data) {
        config.data = data;
      }

      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Helper methods for common HTTP methods
  async get(endpoint) {
    return this.makeAuthenticatedRequest('GET', endpoint);
  }

  async post(endpoint, data) {
    return this.makeAuthenticatedRequest('POST', endpoint, data);
  }

  async put(endpoint, data) {
    return this.makeAuthenticatedRequest('PUT', endpoint, data);
  }

  async delete(endpoint) {
    return this.makeAuthenticatedRequest('DELETE', endpoint);
  }

  async verify(userData) {
    const verifyData = {
      testMode: true,
      checks: ["prefill"],
      country: "USA",
      userConsent: true,
      clientReference: "test7",
      ssn: "123-45-6789",
      phoneNumber: "+12506581904",
      emailLimit: 2,
      addressLimit: 2
    };

    return this.post('/verify', verifyData);
  }
}

// Create a singleton instance
const apiService = new ApiService();
export default apiService; 