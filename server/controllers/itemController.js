const pool = require('../models/db');

// Get all items
const getAllItems = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT i.*, u.username as seller_name 
      FROM items i 
      JOIN users u ON i.user_id = u.id 
      WHERE i.status = 'active' 
      ORDER BY i.created_at DESC
    `);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get item by ID
const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`
      SELECT i.*, u.username as seller_name 
      FROM items i 
      JOIN users u ON i.user_id = u.id 
      WHERE i.id = $1
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Create new item
const createItem = async (req, res) => {
  try {
    const { title, description, category, price, item_type } = req.body;
    const userId = req.user.id;

    const result = await pool.query(
      'INSERT INTO items (user_id, title, description, category, price, item_type) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [userId, title, description, category, price, item_type]
    );

    res.status(201).json({
      message: 'Item created successfully',
      item: result.rows[0]
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Update item
const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, price, item_type, status } = req.body;
    const userId = req.user.id;

    // Check if item belongs to user
    const itemCheck = await pool.query(
      'SELECT * FROM items WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (itemCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found or not authorized' });
    }

    const result = await pool.query(
      'UPDATE items SET title = $1, description = $2, category = $3, price = $4, item_type = $5, status = $6, updated_at = CURRENT_TIMESTAMP WHERE id = $7 RETURNING *',
      [title, description, category, price, item_type, status, id]
    );

    res.json({
      message: 'Item updated successfully',
      item: result.rows[0]
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete item
const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if item belongs to user
    const itemCheck = await pool.query(
      'SELECT * FROM items WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (itemCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Item not found or not authorized' });
    }

    await pool.query('DELETE FROM items WHERE id = $1', [id]);

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
}; 