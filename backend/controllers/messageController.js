const Message = require('../models/Message');

// Get messages between two users
const getMessages = async (req, res) => {
  try {
    const { recipientId } = req.params;
    const senderId = req.userId;

    const messages = await Message.find({
      $or: [
        { sender: senderId, recipient: recipientId },
        { sender: recipientId, recipient: senderId }
      ]
    })
      .populate('sender', 'username email')
      .populate('recipient', 'username email')
      .sort({ createdAt: 1 });

    res.json({ messages });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Save message to database
const saveMessage = async (req, res) => {
  try {
    const { recipientId, content } = req.body;
    const senderId = req.userId;

    if (!content || !recipientId) {
      return res.status(400).json({ message: 'Content and recipientId are required' });
    }

    const message = new Message({
      sender: senderId,
      recipient: recipientId,
      content
    });

    await message.save();
    await message.populate('sender', 'username email');
    await message.populate('recipient', 'username email');

    res.status(201).json({ message });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Mark messages as read
const markAsRead = async (req, res) => {
  try {
    const { messageIds } = req.body;

    await Message.updateMany(
      { _id: { $in: messageIds } },
      { isRead: true, readAt: new Date() }
    );

    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getMessages, saveMessage, markAsRead };
