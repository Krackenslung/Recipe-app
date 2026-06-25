// Import dependencies
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const cookieParser = require('cookie-parser');
const cors = require('cors');

// Read routes
const authRoutes = require('./routes/auth.routes.js');
const usersRoutes = require('./routes/users.routes.js');
const catalogRoutes = require('./routes/catalog.routes.js');
const recipeRoutes = require('./routes/recipe.routes.js');

// Create server
const app = express();

app.use(express.json());

// Cookie parser
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

// Cors
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(passport.initialize());
app.use(passport.session());

// Test route
app.get("/", (req, res) => {
    res.send("Server is running");
});

// Use routes
app.use('/auth', authRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api', catalogRoutes);
app.use('/api', recipeRoutes);

module.exports = app;
