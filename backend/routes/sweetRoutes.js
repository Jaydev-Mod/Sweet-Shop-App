const express = require('express');
const router = express.Router();
const sweetController = require('../controllers/sweetController');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware'); 
const admin = require('../middleware/adminMiddleware');


router.post('/', auth, admin, upload.single('image'), sweetController.addSweet);
router.get('/', sweetController.getAllSweets);
router.delete('/:id', auth, admin, sweetController.deleteSweet);
router.put('/:id', auth, admin, upload.single('image'), sweetController.updateSweet);

module.exports = router;