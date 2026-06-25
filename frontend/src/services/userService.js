const BASE_URL = 'http://localhost:5000/api';

const request = async (method, path, body) => {
    let res;
    try {
        res = await fetch(`${BASE_URL}${path}`, {
            method,
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            ...(body !== undefined ? { body: JSON.stringify(body) } : {})
        });
    } catch {
        throw { errorMessage: 'No connection to backend server' };
    }

    let data;
    try {
        data = await res.json();
    } catch {
        throw { errorMessage: `Server Error: (${res.status})` };
    }

    if (res.status === 401) {
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
        throw data;
    }

    if (!res.ok) throw data;
    return data;
};

const getUserById = (id) => request('GET', `/users/${id}`);
const updateUser = (id, data) => request('PUT', `/users/${id}`, data);
const deleteUser = (id) => request('DELETE', `/users/${id}`);

export { getUserById, updateUser, deleteUser };
