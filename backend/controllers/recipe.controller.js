const { generateRecipesAI } = require('../services/gemini.services.js');
const Recipe = require('../models/recipe.model.js');
const Filter = require('../models/filter.model.js');
const FilterCuisine = require('../models/filter.cuisine.model.js');
const FilterDiet = require('../models/filter.diet.model.js');
const FilterIngredient = require('../models/filter.ingredient.model.js');
const RecipeCuisine = require('../models/recipe.cuisine.model.js');
const RecipeDiet = require('../models/recipe.diet.model.js');
const RecipeIngredient = require('../models/recipe.ingredient.model.js');
const Cuisine = require('../models/cuisine.model.js');
const Diet = require('../models/diet.model.js');
const Ingredient = require('../models/ingredient.model.js');
const { sql, getPool } = require('../config/database.js');

// Verify catalogs
async function verifyCatalog(table, name) {
    const clean = String(name).trim().toLowerCase();
    let r = await getPool().request()
        .input('name', sql.NVarChar, clean)
        .query(`SELECT Id FROM ${table} WHERE LOWER(Name) = @name`);
    if (r.recordset.length > 0) return r.recordset[0].Id;
    try {
        r = await getPool().request()
            .input('name', sql.NVarChar, name.trim())
            .query(`INSERT INTO ${table} (Name) OUTPUT INSERTED.Id VALUES (@name)`);
        return r.recordset[0].Id;
    } catch {
        r = await getPool().request()
            .input('name', sql.NVarChar, clean)
            .query(`SELECT Id FROM ${table} WHERE LOWER(Name) = @name`);
        return r.recordset[0].Id;
    }
}

// Save Filter from Gemini
async function addFilter(userId, f) {
    const filterId = await Filter.add(userId, f);
    for (const c of f.cuisines) {
        const id = await verifyCatalog('Cuisines', c.name);
        await FilterCuisine.add(filterId, id);
    }
    for (const d of f.diets) {
        const id = await verifyCatalog('Diets', d.name);
        await FilterDiet.add(filterId, id);
    }
    for (const i of f.ingredients) {
        const id = await verifyCatalog('Ingredients', i.name);
        await FilterIngredient.add(filterId, id, i.include);
    }
}

// Save Recipe from Gemini
async function addRecipe(userId, chatid, r) {
    const recipeId = await Recipe.addRecipe(userId, chatid, r);
    for (const c of r.cuisines) {
        const id = await verifyCatalog('Cuisines', c.name);
        await RecipeCuisine.add(recipeId, id);
    }
    for (const d of r.diets) {
        const id = await verifyCatalog('Diets', d.name);
        await RecipeDiet.add(recipeId, id);
    }
    for (const i of r.ingredients) {
        const id = await verifyCatalog('Ingredients', i.name);
        await RecipeIngredient.add(recipeId, id);
    }
}

// Create Recipes from Gemini
async function createRecipes(req, res) {
    try {
        const { filter } = req.body;
        const chatid = req.body.chatid || Math.floor(Date.now() / 1000);
        const userId = req.user?.id ?? null;

        if (!filter) {
            return res.status(400).json({ status: 400, errorMessage: 'Missing required fields.' });
        }

        const ai = await generateRecipesAI(chatid, filter);

        if (userId) {
            await addFilter(userId, ai.filter);
            for (const recipe of ai.recipes) await addRecipe(userId, chatid, recipe);
            console.log(`Saved ${ai.recipes.length} recipes for user ${userId}`);
        } else {
            console.warn('No userid');
        }

        return res.status(201).json({ chatid, filter: ai.filter, recipes: ai.recipes });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

// Assembles recipes
async function assembleRecipes(recipes) {
    if (recipes.length === 0) return recipes;
    const [cuisines, diets, ingredients, recipeCuisines, recipeDiets, recipeIngredients] = await Promise.all([
        Cuisine.getAll(),
        Diet.getAll(),
        Ingredient.getAll(),
        RecipeCuisine.getAll(),
        RecipeDiet.getAll(),
        RecipeIngredient.getAll()
    ]);

    const cuisineNames = new Map(cuisines.map(c => [c.Id, c.Name]));
    const dietNames = new Map(diets.map(d => [d.Id, d.Name]));
    const ingredientNames = new Map(ingredients.map(i => [i.Id, i.Name]));

    const groupByRecipe = (links, idKey, names) => {
        const map = new Map();
        for (const link of links) {
            const name = names.get(link[idKey]);
            if (!name) continue;
            if (!map.has(link.RecipeId)) map.set(link.RecipeId, []);
            map.get(link.RecipeId).push(name);
        }
        return map;
    };

    const cuisinesByRecipe = groupByRecipe(recipeCuisines, 'CuisineId', cuisineNames);
    const dietsByRecipe = groupByRecipe(recipeDiets, 'DietId', dietNames);
    const ingredientsByRecipe = groupByRecipe(recipeIngredients, 'IngredientId', ingredientNames);

    return recipes.map(r => ({
        ...r,
        cuisines: cuisinesByRecipe.get(r.Id) || [],
        diets: dietsByRecipe.get(r.Id) || [],
        ingredients: ingredientsByRecipe.get(r.Id) || []
    }));
}

// Get all Recipes
async function getAllRecipes(req, res) {
    try {
        const recipes = await assembleRecipes(await Recipe.getAll());
        return res.status(200).json({ status: 200, data: recipes });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ status: 500, errorMessage: 'Internal Server Error.' });
    }
}

module.exports = { createRecipes, getAllRecipes };
