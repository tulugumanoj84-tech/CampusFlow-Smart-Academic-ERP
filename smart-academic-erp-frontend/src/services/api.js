
import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081/api',
    timeout: 20000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Attach JWT to every API request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('erp_token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle authentication errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            const token = localStorage.getItem('erp_token');

            localStorage.removeItem('erp_token');
            localStorage.removeItem('erp_user');

            // Notify React authentication context
            if (token) {
                window.dispatchEvent(
                    new Event('erp:unauthorized')
                );
            }
        }

        return Promise.reject(error);
    }
);

export default api;
