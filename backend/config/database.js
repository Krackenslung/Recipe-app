const sql = require('mssql');

const useWindowsAuth = !process.env.DB_USER;

// Create SQL connection string
const config = {
    ...(useWindowsAuth ? {} : { user: process.env.DB_USER, password: process.env.DB_PASSWORD }),
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT),
    options: {
        trustServerCertificate: true,
        encrypt: false,
        ...(useWindowsAuth && { trustedConnection: true })
    }
};

let pool;

// Create connection
const connectDB = async () => {
    try {
        pool = await sql.connect(config);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("DB Connection failed", error.message);
        process.exit(1);
    }
};

const getPool = () => pool;

module.exports = { sql, connectDB, getPool };