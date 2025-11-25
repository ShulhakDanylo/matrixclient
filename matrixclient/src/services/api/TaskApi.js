import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from '../../utils/constants';

export const taskApi = {
    // -------------------------
    // 🟣 СТВОРИТИ ЗАВДАННЯ (множення матриць)
    // -------------------------
    createMatrixTask: async (matrixA, matrixB, userId) => {
        try {
            // Формуємо DTO для бекенду
            const dto = {
                UserId: userId,
                Description: 'Множення матриць',
                CoefficientsJson: JSON.stringify(matrixA),
                ConstantsJson: JSON.stringify(matrixB),
            };

            const response = await axiosInstance.post(API_ENDPOINTS.TASKS.CREATE, dto);

            return {
                success: true,
                data: response.data,
            };
        } catch (error) {
            console.error('Create matrix task error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка створення завдання',
            };
        }
    },


    // -------------------------
    // 🟣 ОТРИМАТИ ЗАВДАННЯ ПО ID
    // -------------------------
    getMatrixTaskById: async (taskId) => {
        try {
            const response = await axiosInstance.get(API_ENDPOINTS.TASKS.GET_BY_ID(taskId));

            return {
                success: true,
                data: response.data,
            };
        } catch (error) {
            console.error('Get matrix task error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка отримання завдання',
            };
        }
    },

    // -------------------------
    // 🟣 ОНОВИТИ СТАТУС ЗАВДАННЯ
    // -------------------------
    updateMatrixTaskStatus: async (taskId, status) => {
        try {
            const response = await axiosInstance.post(API_ENDPOINTS.TASKS.UPDATE_STATUS, {
                id: taskId,
                status,
            });

            return {
                success: true,
                data: response.data,
            };
        } catch (error) {
            console.error('Update matrix task status error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка оновлення статусу завдання',
            };
        }
    },

    // -------------------------
    // 🟣 ВИДАЛИТИ ЗАВДАННЯ
    // -------------------------
    deleteMatrixTask: async (taskId) => {
        try {
            await axiosInstance.delete(API_ENDPOINTS.TASKS.DELETE(taskId));

            return {
                success: true,
            };
        } catch (error) {
            console.error('Delete matrix task error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка видалення завдання',
            };
        }
    },

    // -------------------------
    // 🟣 ОТРИМАТИ ВСІ ЗАВДАННЯ КОРИСТУВАЧА
    // -------------------------
    getMatrixTasksByUserId: async (userId) => {
        try {
            const response = await axiosInstance.get(API_ENDPOINTS.TASKS.GET_BY_USER_ID(userId));

            return {
                success: true,
                data: response.data,
            };
        } catch (error) {
            console.error('Get matrix tasks by user error:', error);
            return {
                success: false,
                error: error.response?.data?.message || 'Помилка отримання завдань',
                data: [],
            };
        }
    },
};
