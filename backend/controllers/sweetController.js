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
            imageUrl 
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
        const sweets = await Sweet.find(); 
        res.json(sweets); 
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.deleteSweet = async (req, res) => {
    try {
        const sweet = await Sweet.findById(req.params.id);
        
        if (!sweet) {
            return res.status(404).json({ message: 'Sweet not found' });
        }

        await sweet.deleteOne();
        
        res.json({ message: 'Sweet removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateSweet = async (req, res) => {
    try {
        const { name, category, price, quantity, description } = req.body;
        
        let sweet = await Sweet.findById(req.params.id);
        if (!sweet) return res.status(404).json({ message: 'Sweet not found' });

        sweet.name = name || sweet.name;
        sweet.category = category || sweet.category;
        sweet.price = price || sweet.price;
        sweet.quantity = quantity || sweet.quantity;
        sweet.description = description || sweet.description;

        if (req.file) {
            sweet.imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const updatedSweet = await sweet.save();
        res.json(updatedSweet);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};