import { create } from 'zustand';
import { taskApi } from '../services/api/TaskApi';

export const useMatrixStore = create((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,
    pollingIntervals: {},

    // -------------------------
    // Отримати всі завдання користувача
    // -------------------------
    fetchTasks: async (userId) => {
        set({ isLoading: true, error: null });

        const result = await taskApi.getMatrixTasksByUserId(userId);

        if (result.success) {
            set({ tasks: result.data, isLoading: false });
            get().startPollingForActiveTasks();
        } else {
            set({ tasks: [], isLoading: false, error: result.error });
        }
    },

    // -------------------------
    // Створити нове завдання (множення матриць)
    // -------------------------
    createTask: async (matrixA, matrixB, userId) => {
        set({ isLoading: true, error: null });

        // Тепер передаємо просто матриці і userId, API сам формує DTO
        const result = await taskApi.createMatrixTask(matrixA, matrixB, userId);

        if (result.success) {
            set((state) => ({
                tasks: [result.data, ...state.tasks],
                isLoading: false,
            }));

            get().startPollingForTask(result.data.id);

            return { success: true, data: result.data };
        } else {
            set({ isLoading: false, error: result.error });
            return { success: false, error: result.error };
        }
    },


    // -------------------------
    // Оновити локально завдання
    // -------------------------
    updateTask: (taskId, updatedData) => {
        set((state) => ({
            tasks: state.tasks.map(task =>
                task.id === taskId ? { ...task, ...updatedData } : task
            ),
        }));
    },

    // -------------------------
    // Polling для одного завдання
    // -------------------------
    startPollingForTask: (taskId) => {
        const { pollingIntervals } = get();

        if (pollingIntervals[taskId]) return;

        const intervalId = setInterval(async () => {
            const result = await taskApi.getMatrixTaskById(taskId);

            if (result.success) {
                const task = result.data;
                get().updateTask(taskId, task);

                // Status: 2=Completed, 3=Failed, 4=Cancelled
                if ([2, 3, 4].includes(task.status)) {
                    get().stopPollingForTask(taskId);
                }
            } else {
                console.error(`Failed to poll matrix task ${taskId}:`, result.error);
            }
        }, 3000);

        set((state) => ({
            pollingIntervals: { ...state.pollingIntervals, [taskId]: intervalId },
        }));
    },

    stopPollingForTask: (taskId) => {
        const { pollingIntervals } = get();

        if (pollingIntervals[taskId]) {
            clearInterval(pollingIntervals[taskId]);
            set((state) => {
                const newIntervals = { ...state.pollingIntervals };
                delete newIntervals[taskId];
                return { pollingIntervals: newIntervals };
            });
        }
    },

    startPollingForActiveTasks: () => {
        const { tasks } = get();
        const activeTasks = tasks.filter(task => [0, 1].includes(task.status));
        activeTasks.forEach(task => get().startPollingForTask(task.id));
    },

    stopAllPolling: () => {
        const { pollingIntervals } = get();
        Object.values(pollingIntervals).forEach(clearInterval);
        set({ pollingIntervals: {} });
    },

    // -------------------------
    // Видалити завдання
    // -------------------------
    deleteTask: async (taskId) => {
        get().stopPollingForTask(taskId);

        const result = await taskApi.deleteMatrixTask(taskId);

        if (result.success) {
            set((state) => ({
                tasks: state.tasks.filter(task => task.id !== taskId),
            }));
            return { success: true };
        } else {
            return { success: false, error: result.error };
        }
    },

    // -------------------------
    // Отримати завдання за статусом
    // -------------------------
    getTasksByStatus: (status) => {
        const { tasks } = get();
        if (status === 'all') return tasks;

        const statusMap = {
            'Queued': 0,
            'Running': 1,
            'Completed': 2,
            'Failed': 3,
            'Cancelled': 4,
        };

        const statusCode = statusMap[status];
        return tasks.filter(task => task.status === statusCode);
    },

    // -------------------------
    // Очистити помилку
    // -------------------------
    clearError: () => set({ error: null }),

    // -------------------------
    // Очистити всі завдання (logout)
    // -------------------------
    clearTasks: () => {
        get().stopAllPolling();
        set({ tasks: [], error: null, isLoading: false, pollingIntervals: {} });
    },

    // -------------------------
    // Змінити статус завдання
    // -------------------------
    changeTaskStatus: async (taskId, newStatus) => {
        const result = await taskApi.updateMatrixTaskStatus(taskId, newStatus);

        if (result.success) {
            get().updateTask(taskId, result.data);

            if (newStatus === 4) get().stopPollingForTask(taskId);
            if (newStatus === 0) get().startPollingForTask(taskId);

            return { success: true };
        }

        return { success: false, error: result.error };
    },
}));
