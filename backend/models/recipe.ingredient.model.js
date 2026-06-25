const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (recipeId, ingredientId) => {
    const result = await getPool().request()
        .input('RecipeId', sql.Int, recipeId)
        .input('IngredientId', sql.Int, ingredientId)
        .query(`
            INSERT INTO RecipeIngredients (RecipeId, IngredientId)
            OUTPUT INSERTED.Id, INSERTED.RecipeId, INSERTED.IngredientId, INSERTED.Status, INSERTED.CreatedAt
            VALUES (@RecipeId, @IngredientId)
        `);
    return result.recordset[0];
};

// GET ALL 
const getAll = async () => {
    const result = await getPool().request()
        .query('SELECT RecipeId, IngredientId FROM RecipeIngredients');
    return result.recordset;
};

module.exports = { add, getAll };
