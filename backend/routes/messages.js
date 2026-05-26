const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middlewares/auth');

// Protected routes
router.get('/:recipientId', authMiddleware, messageController.getMessages);
router.post('/', authMiddleware, messageController.saveMessage);
router.put('/read', authMiddleware, messageController.markAsRead);

module.exports = router;
