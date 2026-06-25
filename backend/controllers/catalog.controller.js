const Cuisine = require('../models/cuisine.model');
const Diet = require('../models/diet.model');
const Ingredient = require('../models/ingredient.model');

// GET - Get all cuisines
const getAllCuisines = async (req, res) => {
    try {
        res.status(200).json({ status: 200, data: await Cuisine.getAll() });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
};

// GET - Get all Diets
const getAllDiets = async (req, res) => {
    try {
        res.status(200).json({ status: 200, data: await Diet.getAll() });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
};

// GET - Get all ingredients
const getAllIngredients = async (req, res) => {
    try {
        res.status(200).json({ status: 200, data: await Ingredient.getAll() });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
};

module.exports = { getAllCuisines, getAllDiets, getAllIngredients };
