import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../../hooks/useAuth';
import './auth.css';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleRegister = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirm) {
            Swal.fire({ icon: 'warning', title: 'Passwords do not match', confirmButtonColor: '#e74c3c' });
            return;
        }

        setLoading(true);
        try {
            await register({ name: form.name, email: form.email, password: form.password });
            Swal.fire({ icon: 'success', title: 'Account created!', text: 'You can now log in.', confirmButtonColor: '#e74c3c' })
                .then(() => navigate('/login'));
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Registration failed',
                text: err?.errorMessage || 'Something went wrong.',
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
                    <h3 className="auth-title">Create Account</h3>
                </div>

                <form onSubmit={handleRegister}>
                    <div className="form-container mb-3">
                        <label className="form-label">Name:</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-user" /></span>
                            <input type="text" name="name" className="form-control" placeholder="Full name"
                                value={form.name} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-container mb-3">
                        <label className="form-label">Email:</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-envelope" /></span>
                            <input type="email" name="email" className="form-control" placeholder="Email"
                                value={form.email} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-container mb-3">
                        <label className="form-label">Password:</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-lock" /></span>
                            <input type="password" name="password" className="form-control" placeholder="Password"
                                value={form.password} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-container mb-4">
                        <label className="form-label">Confirm Password:</label>
                        <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-lock" /></span>
                            <input type="password" name="confirm" className="form-control" placeholder="Confirm password"
                                value={form.confirm} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-container text-center mb-3">
                        <button className="btn btn-auth w-100" type="submit" disabled={loading}>
                            {loading ? <span className="spinner-border spinner-border-sm" /> : 'Sign Up'}
                        </button>
                    </div>
                </form>

                <div className="mt-2 text-center">
                    <small>
                        Already have an account? | <Link to="/login">Log In</Link>
                    </small>
                </div>

            </div>
        </div>
    );
};

export default Register;
