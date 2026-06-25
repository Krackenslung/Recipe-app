const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (filterId, cuisineId) => {
    const result = await getPool().request()
        .input('FilterId', sql.Int, filterId)
        .input('CuisineId', sql.Int, cuisineId)
        .query(`
            INSERT INTO FilterCuisines (FilterId, CuisineId)
            OUTPUT INSERTED.Id, INSERTED.FilterId, INSERTED.CuisineId, INSERTED.Status, INSERTED.CreatedAt
            VALUES (@FilterId, @CuisineId)
        `);
    return result.recordset[0];
};

module.exports = { add };
