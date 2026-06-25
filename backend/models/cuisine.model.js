const { getPool } = require('../config/database.js');

// GET ALL CUISINES
const getAll = async () => {
    const result = await getPool().request()
        .query('SELECT Id, Name, CreatedAt FROM Cuisines ORDER BY Name');
    return result.recordset;
};

module.exports = { getAll };
