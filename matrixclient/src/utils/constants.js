export const API_BASE_URL = "http://localhost:5063/api";

export const API_ENDPOINTS = {
    AUTH: {
        REGISTER: 'http://localhost:5063/api/users/register',
        LOGIN: 'http://localhost:5063/api/users/login',
        LOGOUT: 'http://localhost:5063/api/users/logout',
    },
    TASKS: {
        CREATE: 'http://localhost:5063/api/TaskRecords/create',
        GET_ALL: 'http://localhost:5063/api/TaskRecords',
        GET_BY_USER_ID: (id) => `http://localhost:5063/api/TaskRecords/get-by-user-id/${id}`,
        GET_BY_ID: (id) => `http://localhost:5063/api/TaskRecords/${id}`,
        DELETE: (id) => `http://localhost:5063/api/TaskRecords/${id}`,
        UPDATE_STATUS: 'http://localhost:5063/api/TaskRecords/update-status',
    },
};

export const TOKEN_KEYS = {
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
    EXPIRES_AT: 'expiresAt'
};
export const USER_KEY = 'user';