import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth';

const useLogout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    return useCallback(async () => {
        await logout();
        navigate('/login');
    }, [logout, navigate]);
};

export { useLogout };
