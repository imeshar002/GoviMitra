import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
    headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
    const user = localStorage.getItem('govimitra_user');
    if (user) {
        const parsed = JSON.parse(user);
        if (parsed.token) {
            config.headers['Authorization'] = `Bearer ${parsed.token}`;
        }
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 403) {
            return Promise.reject(new Error('Access denied. Please log in again.'));
        }
        const message = error.response?.data?.message || 'Could not reach GoviMitra backend.';
        return Promise.reject(new Error(message));
    }
);

export default api;
