const express = require('express');
const router = express.Router();

const { createRecipes, getAllRecipes } = require('../controllers/recipe.controller.js');
const { authMiddleware } = require('../middleware/auth.middleware.js');

// POST - Recipes
router.post('/recipes/generate', authMiddleware, createRecipes);
// GET - All recipes
router.get('/recipes', getAllRecipes);

module.exports = router;
