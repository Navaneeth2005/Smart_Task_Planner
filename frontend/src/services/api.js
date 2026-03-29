/**
 * API Service
 * Handles all HTTP requests to backend
 */

const API_BASE = 'http://localhost:5000/api';

class ApiService {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
            ...options,
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.error || 'Request failed');
            }
            
            return data;
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            throw error;
        }
    }

    // Auth APIs
    static async login(email, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    }

    static async signup(username, email, password) {
        return this.request('/auth/signup', {
            method: 'POST',
            body: JSON.stringify({ username, email, password }),
        });
    }

    // Task APIs
    static async getTasks() {
        return this.request('/tasks');
    }

    static async getTask(id) {
        return this.request(`/tasks/${id}`);
    }

    static async createTask(task) {
        return this.request('/tasks', {
            method: 'POST',
            body: JSON.stringify(task),
        });
    }

    static async updateTask(id, updates) {
        return this.request(`/tasks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates),
        });
    }

    static async deleteTask(id) {
        return this.request(`/tasks/${id}`, {
            method: 'DELETE',
        });
    }

    // Analytics APIs
    static async getAnalytics() {
        return this.request('/analytics');
    }

    static async getStats() {
        return this.request('/analytics/stats');
    }
}

export default ApiService;
