import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from '../../utils/constants';
import { tokenStorage } from '../storage/tokenStorage';
import { userStorage } from '../storage/userStorage';

export const authApi = {
    // -------------------------
    // 🟣 РЕЄСТРАЦІЯ
    // -------------------------
    register: async (data) => {
        try {
            const response = await axiosInstance.post(API_ENDPOINTS.AUTH.REGISTER, data);

            const { accessToken, refreshToken, expiresAt, userResponseDto } = response.data;

            // Зберігаємо токени
            tokenStorage.setTokens(accessToken, refreshToken, expiresAt);

            // Зберігаємо користувача
            userStorage.setUser(userResponseDto);

            return {
                success: true,
                data: response.data,
            };
        } catch (error) {
            console.error('Register error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка реєстрації',
            };
        }
    },

    // -------------------------
    // 🔵 ЛОГІН
    // -------------------------
    login: async (data) => {
        try {
            const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, data);

            const { accessToken, refreshToken, expiresAt, userResponseDto } = response.data;

            tokenStorage.setTokens(accessToken, refreshToken, expiresAt);
            userStorage.setUser(userResponseDto);

            return {
                success: true,
                data: response.data,
            };
        } catch (error) {
            console.error('Login error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка входу',
            };
        }
    },

    // -------------------------
    // 🔴 ВИХІД
    // -------------------------
    logout: async () => {
        try {
            const refreshToken = tokenStorage.getRefreshToken();

            if (refreshToken) {
                await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT, {
                    refreshToken: refreshToken
                });
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            tokenStorage.clearTokens();
            userStorage.clearUser();
        }
    },

    // -------------------------
    // 🟡 ПЕРЕВІРКА АВТОРИЗАЦІЇ
    // -------------------------
    isAuthenticated: () => {
        const token = tokenStorage.getAccessToken();
        return token && !tokenStorage.isTokenExpired();
    },

    // -------------------------
    // 🟢 ПОТОЧНИЙ КОРИСТУВАЧ
    // -------------------------
    getCurrentUser: () => {
        return userStorage.getUser();
    },
};

export default authApi;