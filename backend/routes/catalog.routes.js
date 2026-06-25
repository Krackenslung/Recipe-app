const express = require('express');
const router = express.Router();

const { getAllCuisines, getAllDiets, getAllIngredients } = require('../controllers/catalog.controller');

// GET - Cuisine
router.get('/cuisines', getAllCuisines);
// GET - Diets
router.get('/diets', getAllDiets);
// GET - Ingredients
router.get('/ingredients', getAllIngredients);

module.exports = router;
