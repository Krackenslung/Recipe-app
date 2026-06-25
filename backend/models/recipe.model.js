const { sql, getPool } = require('../config/database.js');

// ADD
const addRecipe = async (userId, chatid, r) => {
    const result = await getPool().request()
        .input('UserId', sql.Int, userId)
        .input('ChatId', sql.Int, chatid)
        .input('Image', sql.NVarChar, r.image || null)
        .input('Name', sql.NVarChar, r.name.substring(0, 150))
        .input('Description', sql.NVarChar, r.description.substring(0, 255))
        .input('Instructions', sql.NVarChar, r.instructions)
        .input('CostLevel', sql.Int, r.costLevel)
        .input('DifficultyLevel', sql.Int, r.difficultyLevel)
        .input('Calories', sql.Int, r.calories)
        .input('Servings', sql.Int, r.servings)
        .input('PrepTime', sql.Int, r.prepTime)
        .input('CookTime', sql.Int, r.cookTime)
        .query(`
            INSERT INTO Recipes (UserId, ChatId, Image, Name, Description, Instructions, CostLevel, DifficultyLevel, Calories, Servings, PrepTime, CookTime)
            OUTPUT INSERTED.Id
            VALUES (@UserId, @ChatId, @Image, @Name, @Description, @Instructions, @CostLevel, @DifficultyLevel, @Calories, @Servings, @PrepTime, @CookTime)
        `);
    return result.recordset[0].Id;
};

// GET ALL RECIPES
const getAll = async () => {
    const result = await getPool().request()
        .query(`
            SELECT Id, UserId, ChatId, Image, Name, Description, Instructions, CostLevel, DifficultyLevel, Calories, Servings, PrepTime, CookTime, Status, CreatedAt
            FROM Recipes
            ORDER BY CreatedAt DESC
        `);
    return result.recordset;
};

// GET RECIPES BY USER ID
const getByUserId = async (userId) => {
    const result = await getPool().request()
        .input('UserId', sql.Int, userId)
        .query(`
            SELECT Id, UserId, ChatId, Image, Name, Description, Instructions, CostLevel, DifficultyLevel, Calories, Servings, PrepTime, CookTime, Status, CreatedAt
            FROM Recipes
            WHERE UserId = @UserId
            ORDER BY CreatedAt DESC
        `);
    return result.recordset;
};

module.exports = { addRecipe, getAll, getByUserId };
