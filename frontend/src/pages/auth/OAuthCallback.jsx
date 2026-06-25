import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

function OAuthCallback() {
    const navigate = useNavigate();
    const { loginFromOAuth } = useAuth();
    const processed = useRef(false);

    useEffect(() => {
        if (processed.current) return;
        processed.current = true;

        const params = new URLSearchParams(window.location.search);
        const raw = params.get('user');

        if (!raw) {
            navigate('/login?error=google');
            return;
        }

        try {
            const user = JSON.parse(decodeURIComponent(raw));
            loginFromOAuth(user);
            navigate('/');
        } catch {
            navigate('/login?error=google');
        }
    }, []);

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="text-center">
                <div className="spinner-border text-danger mb-3" />
                <p className="text-muted">Signing you in…</p>
            </div>
        </div>
    );
}

export default OAuthCallback;
