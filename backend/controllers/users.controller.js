const bcrypt = require('bcrypt');
const { sql, getPool } = require('../config/database');
const Recipe = require('../models/recipe.model.js');
const Filter = require('../models/filter.model.js');

// find user by id
async function findUser(id) {
    const pool = getPool();
    const r = await pool.request()
        .input('Id', sql.Int, id)
        .query('SELECT Id FROM Users WHERE Id = @Id');
    return r.recordset[0] || null;
}

// GET - Get all users
async function getAllUsers(req, res) {
    try {
        const pool = getPool();
        const result = await pool.request().query(
            'SELECT Id, Name, Email, Role, Status, IsActive, CreatedAt FROM Users ORDER BY CreatedAt DESC'
        );
        return res.status(200).json({ status: 200, data: result.recordset });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

// GET - Get user by id
async function getUserById(req, res) {
    try {
        const { id } = req.params;
        const pool = getPool();
        const result = await pool.request()
            .input('Id', sql.Int, id)
            .query('SELECT Id, Name, Email, Role, Status, IsActive, CreatedAt FROM Users WHERE Id = @Id');

        if (!result.recordset[0]) {
            return res.status(404).json({ status: 404, errorMessage: 'User not found.' });
        }

        const [recipes, filters] = await Promise.all([
            Recipe.getByUserId(id),
            Filter.getByUserId(id)
        ]);

        return res.status(200).json({ status: 200, data: { user: result.recordset[0], recipes, filters } });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

// GET - Get user by email
async function updateUser(req, res) {
    try {
        const { id } = req.params;
        const { name, email, role, status } = req.body || {};

        if (!name || !email) {
            return res.status(400).json({ status: 400, errorMessage: 'name and email are required.' });
        }

        if (!await findUser(id)) {
            return res.status(404).json({ status: 404, errorMessage: 'User not found.' });
        }

        const pool = getPool();

        const duplicate = await pool.request()
            .input('Email', sql.NVarChar(50), email.trim())
            .input('Id', sql.Int, id)
            .query('SELECT Id FROM Users WHERE Email = @Email AND Id <> @Id');
        if (duplicate.recordset.length > 0) {
            return res.status(409).json({ status: 409, errorMessage: 'Email already in use.' });
        }

        const result = await pool.request()
            .input('Id', sql.Int, id)
            .input('Name', sql.NVarChar(50), name.trim())
            .input('Email', sql.NVarChar(50), email.trim())
            .input('Role', sql.NVarChar(10), role || 'User')
            .input('Status', sql.NVarChar(10), status || 'Active')
            .query(`
                UPDATE Users
                SET Name = @Name, Email = @Email, Role = @Role, Status = @Status
                OUTPUT INSERTED.Id, INSERTED.Name, INSERTED.Email, INSERTED.Role, INSERTED.Status, INSERTED.CreatedAt
                WHERE Id = @Id
            `);

        return res.status(200).json({ status: 200, data: result.recordset[0] });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

// Update user
async function updatePassword(req, res) {
    try {
        const { id } = req.params;
        const { currentPassword, newPassword } = req.body || {};

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ status: 400, errorMessage: 'currentPassword and newPassword are required.' });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ status: 400, errorMessage: 'newPassword must be at least 6 characters.' });
        }

        const pool = getPool();
        const result = await pool.request()
            .input('Id', sql.Int, id)
            .query('SELECT Id, PasswordHash FROM Users WHERE Id = @Id');

        if (!result.recordset[0]) {
            return res.status(404).json({ status: 404, errorMessage: 'User not found.' });
        }

        const valid = await bcrypt.compare(currentPassword, result.recordset[0].PasswordHash);
        if (!valid) return res.status(401).json({ status: 401, errorMessage: 'Current password is incorrect.' });

        const hashed = await bcrypt.hash(newPassword, 10);
        await pool.request()
            .input('Id', sql.Int, id)
            .input('Hash', sql.NVarChar(500), hashed)
            .query('UPDATE Users SET PasswordHash = @Hash WHERE Id = @Id');

        return res.status(200).json({ status: 200, message: 'Password updated successfully.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

// Delete user
async function deleteUser(req, res) {
    try {
        const { id } = req.params;
        if (!await findUser(id)) {
            return res.status(404).json({ status: 404, errorMessage: 'User not found.' });
        }
        await getPool().request().input('Id', sql.Int, id).query('DELETE FROM Users WHERE Id = @Id');
        return res.status(200).json({ status: 200, message: 'User deleted successfully.' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

module.exports = { getAllUsers, getUserById, updateUser, updatePassword, deleteUser };