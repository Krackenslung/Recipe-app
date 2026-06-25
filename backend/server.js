// Import dependencies
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// App from app.js
const app = require("./app");

// SQL CONNECT
const {connectDB} = require('./config/database.js');
require('./config/passport.js');

// PORT
const PORT = process.env.PORT || 7000;

// CREATE SERVER
const startServer = async() => {
    try {
        // SQL Server Connection
        await connectDB();
        // Start Server
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error(error);
    }
};

// Start Server
startServer();