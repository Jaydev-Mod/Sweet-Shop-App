const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

router.post('/', auth, orderController.createOrder);

router.get('/my-orders', auth, orderController.getMyOrders);

router.get('/', auth, admin, orderController.getAllOrders);

module.exports = router;