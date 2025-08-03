const express = require('express');
const { 
  getAllItems, 
  getItemById, 
  createItem, 
  updateItem, 
  deleteItem 
} = require('../controllers/itemController');
const auth = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router();

// Validation middleware
const validateItem = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('item_type').isIn(['sell', 'rent', 'swap']).withMessage('Item type must be sell, rent, or swap')
];

// Public routes
router.get('/', getAllItems);
router.get('/:id', getItemById);

// Protected routes (require authentication)
router.post('/', auth, validateItem, createItem);
router.put('/:id', auth, validateItem, updateItem);
router.delete('/:id', auth, deleteItem);

module.exports = router; 