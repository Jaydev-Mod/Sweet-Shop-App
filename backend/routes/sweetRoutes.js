const express = require('express');
const router = express.Router();
const sweetController = require('../controllers/sweetController');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware'); // <--- 1. MAKE SURE THIS IS IMPORTED


router.post('/', auth, upload.single('image'), sweetController.addSweet);

router.get('/', sweetController.getAllSweets);

module.exports = router;