const express = require('express');
const router = express.Router();
const {
    createItem,
    getAllItems,
    getItemById,
    updateItem,
    deleteItem
} = require('../controllers/inventoryController');
const {
    validateCreateItem,
    validateUpdateItem
} = require('../middleware/validation');

router.post('/', validateCreateItem, createItem);
router.get('/', getAllItems);
router.get('/:id', getItemById);
router.put('/:id', validateUpdateItem, updateItem);
router.delete('/:id', deleteItem);

module.exports = router;
