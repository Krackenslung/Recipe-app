import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../../hooks/useAuth';
import { useUser } from '../../hooks/useUser';

function Settings() {
    const { user, updateAuthUser, logout } = useAuth();
    const { update, remove, loading } = useUser();
    const [name, setName] = useState(user?.name ?? '');
    const navigate = useNavigate();

    const handleSave = async (e) => {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) return;
        try {
            await update(user.id, { name: trimmed, email: user.email });
            updateAuthUser({ name: trimmed });
            Swal.fire({ icon: 'success', title: 'Name updated', confirmButtonColor: '#e74c3c' });
        } catch (err) {
            Swal.fire({ icon: 'error', title: 'Update failed', text: err?.errorMessage || 'Something went wrong.', confirmButtonColor: '#e74c3c' });
        }
    };

    const handleDelete = async () => {
        const result = await Swal.fire({
            icon: 'warning',
            title: 'Are you sure?',
            text: 'This action cannot be undone.',
            showCancelButton: true,
            confirmButtonText: 'Delete',
            confirmButtonColor: '#e74c3c'
        });
        if (!result.isConfirmed) return;
        try {
            await remove(user.id);
            await logout();
            navigate('/login');
        } catch (err) {
            Swal.fire({ icon: 'error', title: 'Delete failed', text: err?.errorMessage || 'Something went wrong.', confirmButtonColor: '#e74c3c' });
        }
    };

    return (
        <div className="p-3" style={{ maxWidth: '360px' }}>
            <h4 className="mb-4">Settings</h4>

            <form onSubmit={handleSave} className="mb-5">
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>
                <button className="btn btn-danger" type="submit" disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm" /> : 'Change'}
                </button>
            </form>

            <button className="btn btn-outline-danger" onClick={handleDelete} disabled={loading}>
                Delete Account
            </button>
        </div>
    );
}

export default Settings;
