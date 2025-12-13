const Sweet = require('../models/Sweet');

exports.addSweet = async (req, res) => {
    try {
        console.log("1. Request Received!");
        console.log("2. Content-Type:", req.headers['content-type']);
        console.log("3. Body:", req.body);
        console.log("4. File:", req.file);
        const { name, category, price, quantity, description } = req.body;

        // Construct the Image URL
        // If a file was uploaded, use its path. Otherwise, leave it empty.
        // We add 'http://localhost:5000/' so the frontend can access it easily.
        const imageUrl = req.file
            ? `http://localhost:5000/uploads/${req.file.filename}`
            : '';

        const newSweet = new Sweet({
            name,
            category,
            price,
            quantity,
            description,
            imageUrl // Save the full URL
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