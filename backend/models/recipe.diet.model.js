const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (recipeId, dietId) => {
    const result = await getPool().request()
        .input('RecipeId', sql.Int, recipeId)
        .input('DietId', sql.Int, dietId)
        .query(`
            INSERT INTO RecipeDiets (RecipeId, DietId)
            OUTPUT INSERTED.Id, INSERTED.RecipeId, INSERTED.DietId, INSERTED.Status, INSERTED.CreatedAt
            VALUES (@RecipeId, @DietId)
        `);
    return result.recordset[0];
};

// GET ALL
const getAll = async () => {
    const result = await getPool().request()
        .query('SELECT RecipeId, DietId FROM RecipeDiets');
    return result.recordset;
};

module.exports = { add, getAll };
