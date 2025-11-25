import { create } from 'zustand';
import { authApi } from '../services/api/authApi';
import { tokenStorage } from '../services/storage/TokenStorage';
import { userStorage } from '../services/storage/UserStorage';

export const useAuthStore = create((set) => ({
    user: userStorage.getUser(),                                // завантаження юзера при старті
    isAuthenticated: authApi.isAuthenticated(),                 // перевірка токена
    isLoading: false,
    error: null,

    // --- РЕЄСТРАЦІЯ ---
    register: async (data) => {
        set({ isLoading: true, error: null });

        const result = await authApi.register(data);

        if (!result.success) {
            set({ error: result.error, isLoading: false });
            return { success: false, error: result.error };
        }

        const { userResponseDto } = result.data;

        set({
            user: userResponseDto,
            isAuthenticated: true,
            isLoading: false,
        });

        return { success: true };
    },

    // --- ЛОГІН ---
    login: async (data) => {
        set({ isLoading: true, error: null });

        const result = await authApi.login(data);

        if (!result.success) {
            set({ error: result.error, isLoading: false });
            return { success: false, error: result.error };
        }

        const { userResponseDto } = result.data;

        set({
            user: userResponseDto,
            isAuthenticated: true,
            isLoading: false,
        });

        return { success: true };
    },

    // --- ВИХІД ---
    logout: async () => {
        try {
            await authApi.logout();
        } finally {
            tokenStorage.clearTokens();
            userStorage.clearUser();

            set({
                user: null,
                isAuthenticated: false,
                error: null,
            });
        }
    },

    // --- Очищення помилки ---
    clearError: () => set({ error: null }),
}));
