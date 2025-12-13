const Sweet = require('../models/Sweet');

exports.addSweet = async (req, res) => {
    try {
        const { name, category, price, quantity, description } = req.body;

        const newSweet = new Sweet({
            name,
            category,
            price,
            quantity,
            description
        });

        const sweet = await newSweet.save();
        res.status(201).json(sweet);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getAllSweets = async (req, res) => {
    try {
        const sweets = await Sweet.find(); // Fetch all sweets from MongoDB
        res.json(sweets); // Send them back as JSON
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};