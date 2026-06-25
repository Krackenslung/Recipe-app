const express = require('express');
const router = express.Router();

const { getAllUsers, getUserById, updateUser, updatePassword, deleteUser } = require('../controllers/users.controller');
const { authMiddleware, checkRole } = require('../middleware/auth.middleware.js');

// GET all users
router.get('/', authMiddleware, checkRole(['admin', 'moderator']), getAllUsers);
// GET user by ID
router.get('/:id', authMiddleware, getUserById);
// PUT update user
router.put('/:id', authMiddleware, updateUser);
// PUT update password
router.put('/:id/password', authMiddleware, updatePassword);
// DELETE user
router.delete('/:id', authMiddleware, deleteUser);

module.exports = router;
