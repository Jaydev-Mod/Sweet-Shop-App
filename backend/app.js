const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes'); 
const sweetRoutes = require('./routes/sweetRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', authRoutes); 
app.use('/api/sweets', sweetRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Sweet Shop API is running' });
});

module.exports = app;