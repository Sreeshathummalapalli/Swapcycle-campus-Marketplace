const express = require('express');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// In-memory storage for demo purposes
// In a real app, this would be stored in a database
let messages = [];
let messageId = 1;

// Send message to seller
router.post('/contact-seller', auth, [
  body('itemId').isInt().withMessage('Item ID is required'),
  body('message').notEmpty().withMessage('Message is required'),
  body('sellerId').optional().isInt()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { itemId, message, sellerId } = req.body;
    const buyerId = req.user.id;

    // Create message record
    const newMessage = {
      id: messageId++,
      itemId: parseInt(itemId),
      sellerId: sellerId || null,
      buyerId,
      message,
      timestamp: new Date().toISOString(),
      read: false
    };

    messages.push(newMessage);

    // In a real app, you would:
    // 1. Store in database
    // 2. Send email notification to seller
    // 3. Create in-app notification
    // 4. Maybe send SMS if urgent

    console.log('New contact message:', newMessage);

    res.json({ 
      success: true, 
      message: 'Message sent successfully!',
      messageId: newMessage.id
    });

  } catch (error) {
    console.error('Contact seller error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Get messages for current user (as seller)
router.get('/received', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Filter messages where current user is the seller
    const userMessages = messages.filter(msg => msg.sellerId === userId);
    
    res.json(userMessages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to get messages' });
  }
});

// Get messages sent by current user (as buyer)
router.get('/sent', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Filter messages where current user is the buyer
    const userMessages = messages.filter(msg => msg.buyerId === userId);
    
    res.json(userMessages);
  } catch (error) {
    console.error('Get sent messages error:', error);
    res.status(500).json({ error: 'Failed to get sent messages' });
  }
});

// Mark message as read
router.put('/:id/read', auth, async (req, res) => {
  try {
    const messageId = parseInt(req.params.id);
    const userId = req.user.id;
    
    const message = messages.find(msg => 
      msg.id === messageId && (msg.sellerId === userId || msg.buyerId === userId)
    );
    
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }
    
    message.read = true;
    
    res.json({ success: true, message: 'Message marked as read' });
  } catch (error) {
    console.error('Mark read error:', error);
    res.status(500).json({ error: 'Failed to mark message as read' });
  }
});

module.exports = router;
