const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Sweet Shop API is running' });
});

module.exports = app;