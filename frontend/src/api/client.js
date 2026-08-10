import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access');
    const isAuthEndpoint = config.url?.includes('/auth/token') || config.url?.includes('/auth/register');

    if (token && !isAuthEndpoint) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;
        const isAuthEndpoint = original?.url?.includes('/auth/token');

        if (error.response?.status === 401 && !original._retry && !isAuthEndpoint) {
            original._retry = true;
            try {
                const refresh = localStorage.getItem('refresh');
                if (!refresh) throw new Error('No refresh token');
                const res = await axios.post('http://127.0.0.1:8000/api/auth/token/refresh/', { refresh });
                localStorage.setItem('access', res.data.access);
                original.headers.Authorization = `Bearer ${res.data.access}`;
                return api(original);
            } catch (refreshError) {
                localStorage.clear();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);