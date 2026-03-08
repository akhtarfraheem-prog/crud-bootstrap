const express = require('express');
const router = express.Router();
const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
} = require('../controllers/itemController');

// CREATE - Add new item
router.post('/', createItem);

// READ - Get all items
router.get('/', getAllItems);

// READ - Get single item by ID
router.get('/:id', getItemById);

// UPDATE - Update item by ID
router.put('/:id', updateItem);

// DELETE - Delete item by ID
router.delete('/:id', deleteItem);

module.exports = router;
