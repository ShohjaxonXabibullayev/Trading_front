import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Add Auth Token
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle Token Refresh or Logout
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Handle token refresh logic here
      // For now, simple logout redirect
      if (typeof window !== 'undefined') {
        // Read locale from current URL path (e.g. /ru/dashboard → 'ru')
        const pathLocale = window.location.pathname.split('/')[1];
        const validLocales = ['uz', 'ru'];
        const locale = validLocales.includes(pathLocale) ? pathLocale : 'uz';
        window.location.href = `/${locale}/login`;
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
