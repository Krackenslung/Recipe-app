const { sql } = require('../config/database.js');

// GET ALL INGREDIENTS
const getAll = async () => {
    const result = await new sql.Request()
        .query('SELECT Id, Name, CreatedAt FROM Ingredients ORDER BY Name');
    return result.recordset;
};

module.exports = { getAll };
