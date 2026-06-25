const { sql, getPool } = require('../config/database.js');

// ADD
const add = async (filterId, dietId) => {
    const result = await getPool().request()
        .input('FilterId', sql.Int, filterId)
        .input('DietId', sql.Int, dietId)
        .query(`
            INSERT INTO FilterDiets (FilterId, DietId)
            OUTPUT INSERTED.Id, INSERTED.FilterId, INSERTED.DietId, INSERTED.Status, INSERTED.CreatedAt
            VALUES (@FilterId, @DietId)
        `);
    return result.recordset[0];
};

module.exports = { add };
