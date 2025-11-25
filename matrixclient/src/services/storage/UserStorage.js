import { USER_KEY } from '../../utils/constants';

export const userStorage = {
    setUser: (user) => {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    },

    getUser: () => {
        const user = localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    },

    clearUser: () => {
        localStorage.removeItem(USER_KEY);
    },
};

