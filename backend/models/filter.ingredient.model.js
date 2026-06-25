const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (filterId, ingredientId, include) => {
    const result = await getPool().request()
        .input('FilterId', sql.Int, filterId)
        .input('IngredientId', sql.Int, ingredientId)
        .input('Include', sql.Bit, include ? 1 : 0)
        .query(`
            INSERT INTO FilterIngredients (FilterId, IngredientId, Include)
            OUTPUT INSERTED.Id, INSERTED.FilterId, INSERTED.IngredientId, INSERTED.Include, INSERTED.Status, INSERTED.CreatedAt
            VALUES (@FilterId, @IngredientId, @Include)
        `);
    return result.recordset[0];
};

module.exports = { add };
