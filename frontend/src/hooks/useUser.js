import { useState, useCallback } from 'react';
import { getUserById, updateUser, deleteUser } from '../services/userService';

const useUser = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchById = useCallback(async (id) => {
        setLoading(true); setError(null);
        try {
            const data = await getUserById(id);
            setUser(data.data ?? data);
            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const update = useCallback(async (id, payload) => {
        setLoading(true); setError(null);
        try {
            const data = await updateUser(id, payload);
            setUser(data.data ?? data);
            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const remove = useCallback(async (id) => {
        setLoading(true); setError(null);
        try {
            return await deleteUser(id);
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { user, loading, error, fetchById, update, remove };
};

export { useUser };
