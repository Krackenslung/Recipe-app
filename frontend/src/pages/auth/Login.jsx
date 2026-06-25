import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../../hooks/useAuth';
import logo from '../../assets/recipes_powered_by_gemini_logo.png';
import './auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login({ email, password });
            navigate('/');
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Login failed',
                text: err?.errorMessage || 'Invalid credentials.',
                confirmButtonColor: '#e74c3c'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">

                <div className="text-center mb-4">
                    <img
                        src={logo}
                        alt="Recipe App logo"
                        width={348}
                        height={100}
                        style={{ display: 'block', margin: '0 auto' }}
                        className="mb-3"
                    />
                    <h3 className="auth-title">Log In</h3>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-container mb-3">
                        <label className="form-label">Email:</label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="fas fa-envelope" />
                            </span>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-container mb-3">
                        <label className="form-label">Password:</label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="fas fa-lock" />
                            </span>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-container text-center mb-3">
                        <button className="btn btn-auth w-100" type="submit" disabled={loading}>
                            {loading ? <span className="spinner-border spinner-border-sm" /> : 'Log In'}
                        </button>
                    </div>

                    <div className="form-container text-center mb-3">
                        <a href="http://localhost:5000/auth/google" className="btn btn-outline-secondary w-100">
                            <i className="fab fa-google me-2" />Sign in with Google
                        </a>
                    </div>
                </form>

                <div className="mt-2 text-center">
                    <small>
                        Don't have an account? | <Link to="/register">Sign Up</Link>
                    </small>
                </div>

            </div>
        </div>
    );
};

export default Login;
