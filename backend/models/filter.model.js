const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (userId, f) => {
    const result = await getPool().request()
        .input('UserId', sql.Int, userId)
        .input('CostLevel', sql.Int, f.costLevel)
        .input('DifficultyLevel', sql.Int, f.difficultyLevel)
        .input('Calories', sql.Int, f.calories)
        .input('Servings', sql.Int, f.servings)
        .input('PrepTime', sql.Int, f.prepTime)
        .input('CookTime', sql.Int, f.cookTime)
        .input('Comments', sql.NVarChar, f.comments)
        .query(`
            INSERT INTO Filters (UserId, CostLevel, DifficultyLevel, Calories, Servings, PrepTime, CookTime, Comments)
            OUTPUT INSERTED.Id
            VALUES (@UserId, @CostLevel, @DifficultyLevel, @Calories, @Servings, @PrepTime, @CookTime, @Comments)
        `);
    return result.recordset[0].Id;
};

// GET FILTERS BY USER ID
const getByUserId = async (userId) => {
    const result = await getPool().request()
        .input('UserId', sql.Int, userId)
        .query(`SELECT Id, UserId, CostLevel, DifficultyLevel, Calories, Servings, PrepTime, CookTime, Comments, Status, CreatedAt FROM Filters WHERE UserId = @UserId ORDER BY CreatedAt DESC`);
    return result.recordset;
};

module.exports = { add, getByUserId };
