// Import dependencies 
const express = require('express');
const router = express.Router();
const passport = require("passport");
// Import authController
const { register, login, deleteUser, getAllUsers, getUserById, createToken} = require('../controllers/auth.controller.js');
// Import authMiddleware
const {authMiddleware, oauth} = require('../middleware/auth.middleware.js');

// Home 
router.get('/', (req, res) => {
    res.json({
        success : true,
        message : "Server is up and Running!"
    });
});

// Google login
router.get('/google',passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google callback
router.get('/google/callback',
    (req, res, next) => {
        passport.authenticate('google', (err, user) => {
            if (err) return next(err);
            if (!user) return res.redirect('http://localhost:5173/login?error=google');
            req.user = user;
            next();
        })(req, res, next);
    },
    (req, res) => {
        const token = createToken(req.user);
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 1000 * 60 * 60 * 24
        });
        const userParam = encodeURIComponent(JSON.stringify({
            id: req.user.id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role
        }));
        res.redirect(`http://localhost:5173/auth/callback?user=${userParam}`);
    }
);

// Profile
router.get('/profile', oauth, (req, res) => {
    res.json({
        status: 200,
        message: "Welcome",
        user: req.user
    });
});

// Add user - POST 
router.post('/register', register);

// Login user - POST
router.post('/login', login);   

// Logout - POST
router.post('/logout', (req, res) => {
    res.clearCookie('token', { path: '/' });
    res.json({
        success : true,
        message : "Logged out successfully"
    });
});

// Delete user by ID - DELETE
router.delete('/users/:id', authMiddleware, deleteUser);

// Get all users - GET
router.get('/users', authMiddleware, getAllUsers);

// Get user by ID - GET
router.get('/users/:id', authMiddleware, getUserById);

// Export module
module.exports = router;