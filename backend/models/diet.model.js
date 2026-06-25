const { getPool } = require('../config/database.js');

// GET ALL DIETS
const getAll = async () => {
    const result = await getPool().request()
        .query('SELECT Id, Name, CreatedAt FROM Diets ORDER BY Name');
    return result.recordset;
};

module.exports = { getAll };
