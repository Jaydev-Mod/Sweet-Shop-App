const Order = require('../models/Order');
const Sweet = require('../models/Sweet');

exports.createOrder = async (req, res) => {
    try {
        const { items, totalAmount } = req.body;

        // 1. Check Stock & Deduct
        for (const item of items) {
            const sweet = await Sweet.findById(item.sweet);
            
            if (!sweet) {
                return res.status(404).json({ message: `Sweet not found: ${item.name}` });
            }
            if (sweet.quantity < item.quantity) {
                return res.status(400).json({ message: `Not enough stock for ${sweet.name}` });
            }

            // Deduct stock
            sweet.quantity -= item.quantity;
            await sweet.save();
        }

        // 2. Create Order
        const newOrder = new Order({
            user: req.user.id,
            items: items,
            totalAmount: totalAmount
        });

        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);

    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'username email').sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};