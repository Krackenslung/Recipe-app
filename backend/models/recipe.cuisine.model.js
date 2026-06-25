const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (recipeId, cuisineId) => {
    const result = await getPool().request()
        .input('RecipeId', sql.Int, recipeId)
        .input('CuisineId', sql.Int, cuisineId)
        .query(`
            INSERT INTO RecipeCuisines (RecipeId, CuisineId)
            OUTPUT INSERTED.Id, INSERTED.RecipeId, INSERTED.CuisineId, INSERTED.Status, INSERTED.CreatedAt
            VALUES (@RecipeId, @CuisineId)
        `);
    return result.recordset[0];
};

// GET ALL
const getAll = async () => {
    const result = await getPool().request()
        .query('SELECT RecipeId, CuisineId FROM RecipeCuisines');
    return result.recordset;
};

module.exports = { add, getAll };
