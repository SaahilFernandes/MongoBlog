// server.js
require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const mongoose = require('mongoose');

// Import middleware
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

// Import routes
const blogRoutes = require('./routes/blogRoutes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// --- Connect to MongoDB ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Successfully connected to MongoDB!'))
    .catch(err => console.error('Connection error:', err));


// --- Middlewares ---
// To parse incoming JSON request bodies
app.use(express.json());
// Custom logger middleware
app.use(logger);


// --- Routes ---
app.get('/', (req, res) => {
    res.send('<h1>Blog Management API</h1>');
});

// Mount the blog routes under the /blogs path
app.use('/blogs', blogRoutes);


// --- Centralized Error Handling Middleware ---
// This must be the last middleware used
app.use(errorHandler);


// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});