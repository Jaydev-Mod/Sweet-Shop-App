const express = require('express');
const router = express.Router();
const sweetController = require('../controllers/sweetController');
const auth = require('../middleware/authMiddleware'); 

router.post('/', auth, sweetController.addSweet);

module.exports = router;