const express = require('express');
const router = express.Router();
const { getInventory, addInventory, updateInventory } = require('../controllers/inventoryController');
const auth = require('../middleware/auth');

router.get('/', getInventory);
router.post('/', auth, addInventory); // Protected
router.put('/:id', auth, updateInventory); // Protected

module.exports = router;
