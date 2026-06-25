import { createContext, useContext, useState, useCallback } from 'react';
import { loginApi, logoutApi, registerApi } from '../services/authService';

const USER_KEY = 'auth_user';
const filtersKey = (userId) => `last_filters_${userId}`;

const getSavedUser = () => {
    try { return JSON.parse(localStorage.getItem(USER_KEY)); }
    catch { return null; }
};

const getSavedFilters = (userId) => {
    try { return JSON.parse(localStorage.getItem(filtersKey(userId))); }
    catch { return null; }
};

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getSavedUser);
    const [lastFilters, setLastFilters] = useState(() => {
        const saved = getSavedUser();
        return saved ? getSavedFilters(saved.id) : null;
    });

    const login = useCallback(async (credentials) => {
        const data = await loginApi(credentials);
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
        setUser(data.user);
        return data;
    }, []);

    const logout = useCallback(async () => {
        await logoutApi();
        localStorage.removeItem(USER_KEY);
        setUser(null);
        setLastFilters(null);
    }, []);

    const register = useCallback(async (userData) => {
        return await registerApi(userData);
    }, []);

    const loginFromOAuth = useCallback((oauthUser) => {
        localStorage.setItem(USER_KEY, JSON.stringify(oauthUser));
        setUser(oauthUser);
    }, []);

    const updateAuthUser = useCallback((updates) => {
        setUser((prev) => {
            const next = { ...prev, ...updates };
            localStorage.setItem(USER_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    const saveLastFilters = useCallback((filters) => {
        if (!user) return;
        localStorage.setItem(filtersKey(user.id), JSON.stringify(filters));
        setLastFilters(filters);
    }, [user]);

    const value = { user, lastFilters, login, logout, register, loginFromOAuth, updateAuthUser, saveLastFilters };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (ctx === null) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
};

export { AuthProvider, useAuth };
