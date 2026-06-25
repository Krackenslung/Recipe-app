const { sql } = require('../config/database.js');

// GET BY EMAIL
const findByEmail = async (email) => {
    const result = await new sql.Request().input(
        'email', sql.VarChar, email
    ).query('SELECT * FROM Users WHERE email = @email');
    return result.recordset[0];
};

// ADD
const createUser = async (user) => {
    await new sql.Request()
        .input('name', sql.VarChar, user.name)
        .input('email', sql.VarChar, user.email)
        .input('role', sql.VarChar, 'User')
        .input('passwordHash', sql.NVarChar, 'GOOGLE_OAUTH')
        .query('INSERT INTO Users (Name, Email, Role, PasswordHash) VALUES (@name, @email, @role, @passwordHash)');
};

module.exports = { findByEmail, createUser };
