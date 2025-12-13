const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true
    },
    items: [
        {
            sweet: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Sweet', 
                required: true
            },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true }, 
            name: { type: String, required: true }   
        }
    ],
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        default: 'Pending', 
        enum: ['Pending', 'Completed', 'Cancelled']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Order', orderSchema);