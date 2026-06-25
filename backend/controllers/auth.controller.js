// Import dependencies
const bcrypt = require('bcrypt'); //password Encrypt
const jwt = require('jsonwebtoken'); // JWT Login
const { sql } = require('../config/database');

// Create Token for AUTH
const createToken = (user) => {
    // Return sign
    return jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role
    }, process.env.JWT_SECRET, {expiresIn: "1h"});
}

// Add User
const register = async (req, res) => {
    try {
        // Get data from BODY
        const { name, email, password, role: bodyRole } = req.body || {};
        const role = bodyRole || 'User';

        // validate data
        if (!name || !email || !password) {
            //display
            return res.status(400).json({
                status: 400,
                errorMessage: "Empty fields, all fields are required."
            });
        }

        // Check if email already exists
        const existingUser = await sql.query`
            Select * From Users Where Email = ${email}
        `;

        if (existingUser.recordset.length > 0) {
            // Conflict
            return res.status(409).json({
                status: 409,
                errorMessage: "Email already exists."
            });
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Insert user
        await sql.query`
            Insert Into Users (Name, Email, PasswordHash, Role) Values (${name}, ${email}, ${hashedPassword}, ${role})
        `;

        // Response
        // 201 Created
        res.status(201).json({
            status: 201,
            message: "User Added Successfully."
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 500,
            errorMessage: "Internal Server Error."
        });
    }
};

// Login
const login = async (req, res) => {
    try {
        // get login data
        const { email, password } = req.body || {};
        // check fields
        if (!email || !password) {
            return res.status(400).json({
                status: 400,
                errorMessage: "Email and password are required."
            });
        }

        // check DB
        const result = await sql.query`Select * From Users Where Email = ${email}`;
        const user = result.recordset[0];

        // validate user
        if (!user) {
            return res.status(401).json({
                status: 401,
                errorMessage: "Invalid Credentials."
            });
        }

        // validate password
        const validPassword = await bcrypt.compare(
            password,
            user.PasswordHash
        );

        if (!validPassword) {
            return res.status(401).json({
                status: 401,
                errorMessage: "Invalid Credentials"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user.Id,
                email: user.Email,
                role: user.Role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '24h'
            }
        );

        // Create Cookie Http Only
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 1000 * 60 * 60 * 24
        });

        // Set to active
        await sql.query`Update Users Set isActive = 1 Where Id = ${user.Id}`;

        // Response
        res.json({
            status: 200,
            message: "Login Success",
            user: {
                id: user.Id,
                name: user.Name,
                email: user.Email,
                role: user.Role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 500,
            errorMessage: "Internal Server Error."
        });
    }
};

// Logout
const logout = async (req, res) => {
    await sql.query`
        UPDATE Users 
        SET isActive = 0 
        WHERE Id = ${req.user.id}
    `;

    res.clearCookie('token');

    return res.json({
        status: 200,
        message: "Logged out successfully"
    });
};

// Delete user by ID
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        // Check if user exists
        const existingUser = await sql.query`Select * From Users Where Id = ${id}`;

        if (existingUser.recordset.length === 0) {
            return res.status(404).json({
                status: 404,
                errorMessage: "User not found."
            });
        }

        // Delete user
        await sql.query`
            Delete From Users Where Id = ${id}
        `;

        // Response
        res.json({
            status: 200,
            message: "User deleted successfully."
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 500,
            errorMessage: "Internal Server Error."
        });
    }
};

// Get all users
const getAllUsers = async (req, res) => {
    try {
        const result = await sql.query`Select Id, Name, Email, Role From Users`; 

        res.json({
            status: 200,
            users: result.recordset
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 500,
            errorMessage: "Internal Server Error."
        });
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await sql.query`Select Id, Name, Email, Role From Users Where Id = ${id}`;

        const user = result.recordset[0];
        if (!user) {
            return res.status(404).json({
                status: 404,
                errorMessage: "User not found."
            });
        }

        res.json({
            status: 200,
            user
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 500,
            errorMessage: "Internal Server Error."
        });
    }
};

// Export module 
module.exports = {
    register, login, logout, deleteUser, getAllUsers, getUserById, createToken
};