const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        const userId = decoded.id || decoded.userId || (decoded.user && decoded.user.id);

        if (!userId) {
            throw new Error("Invalid Token Structure");
        }

        const user = await User.findById(userId).select('-password');
        
        if (!user) {
            return res.status(401).json({ message: 'User not found in DB' });
        }

        req.user = user;
        next();
    } catch (err) {
        console.error("Auth Error:", err.message);
        res.status(401).json({ message: 'Token is not valid' });
    }
};