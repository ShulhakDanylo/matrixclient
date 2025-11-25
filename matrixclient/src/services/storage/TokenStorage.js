import { TOKEN_KEYS } from '../../utils/constants';

export const tokenStorage = {
    setTokens: (accessToken, refreshToken, expiresAt) => {
        localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, accessToken);
        localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, refreshToken);
        localStorage.setItem(TOKEN_KEYS.EXPIRES_AT, expiresAt);
    },

    getAccessToken: () => {
        return localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
    },

    getRefreshToken: () => {
        return localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
    },

    getExpiresAt: () => {
        return localStorage.getItem(TOKEN_KEYS.EXPIRES_AT);
    },

    clearTokens: () => {
        localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
        localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(TOKEN_KEYS.EXPIRES_AT);
    },

    isTokenExpired: () => {
        const expiresAt = tokenStorage.getExpiresAt();
        if (!expiresAt) return true; // якщо немає токена — вважаємо протермінованим

        return new Date(expiresAt) <= new Date();
    },
};
