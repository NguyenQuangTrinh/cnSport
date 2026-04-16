import { User } from '../types/user';

const API_URL = 'http://localhost:8080/api/v1/auth';

export const authService = {
  async register(data: any): Promise<void> {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Registration failed');
    }
  },

  async login(data: any): Promise<void> {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }
  },

  async logout(): Promise<void> {
    await fetch(`${API_URL}/logout`, { 
      method: 'POST',
      credentials: 'include',
    });
  },

  async getProfile(): Promise<User> {
    const response = await fetch(`${API_URL}/profile`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
    if (!response.ok) throw new Error("Failed to fetch profile");
    const data = await response.json();
    return data.data;
  },

  async updateProfile(profileData: any): Promise<User> {
    const response = await fetch(`${API_URL}/profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(profileData),
    });

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      throw new Error(`Server returned non-JSON response: ${text.substring(0, 100)}`);
    }

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Failed to update profile");
    }
    return result.data;
  },
};
