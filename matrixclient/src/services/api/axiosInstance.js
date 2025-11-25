import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../../utils/constants';
import { tokenStorage } from '../storage/tokenStorage';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// =============================
// REQUEST INTERCEPTOR
// =============================
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = tokenStorage.getAccessToken();

        if (accessToken && !tokenStorage.isTokenExpired()) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// =============================
// RESPONSE INTERCEPTOR
// =============================
axiosInstance.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        // Якщо 401 — пробуємо оновити токен
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = tokenStorage.getRefreshToken();

                if (!refreshToken) {
                    throw new Error('Refresh token missing');
                }

                // Запит на refresh
                const refreshResponse = await axios.post(
                    `${API_BASE_URL}${API_ENDPOINTS.AUTH.REFRESH}`,
                    { refreshToken }
                );

                const {
                    accessToken: newAccessToken,
                    refreshToken: newRefresh,
                    expiresAt,
                } = refreshResponse.data;

                // Зберігаємо нові токени
                tokenStorage.setTokens(newAccessToken, newRefresh, expiresAt);

                // Повторюємо запит із новим токеном
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return axiosInstance(originalRequest);

            } catch (err) {
                // Refresh не спрацював — чистимо токени і редіректим
                tokenStorage.clearTokens();
                window.location.href = '/';
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
