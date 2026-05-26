const User = require('../models/User');
const Message = require('../models/Message');

const socketHandler = (io) => {
  const onlineUsers = new Map();

  io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // User joins
    socket.on('user_join', async (userId) => {
      try {
        // Store user's socket connection
        onlineUsers.set(userId, socket.id);

        // Update user status in database
        await User.findByIdAndUpdate(userId, {
          isOnline: true,
          lastSeen: new Date()
        });

        // Broadcast user online status
        io.emit('user_status', {
          userId,
          isOnline: true,
          lastSeen: new Date()
        });

        socket.userId = userId;
        console.log(`User ${userId} is online`);
      } catch (error) {
        console.error('Error in user_join:', error);
      }
    });

    // Send message
    socket.on('send_message', async (data) => {
      try {
        const { senderId, recipientId, content } = data;

        // Save message to database
        const message = new Message({
          sender: senderId,
          recipient: recipientId,
          content
        });

        await message.save();

        // Get recipient's socket ID
        const recipientSocketId = onlineUsers.get(recipientId);

        // Send message to recipient
        if (recipientSocketId) {
          io.to(recipientSocketId).emit('receive_message', {
            id: message._id,
            sender: senderId,
            recipient: recipientId,
            content,
            createdAt: message.createdAt,
            isRead: false
          });
        }

        // Send confirmation to sender
        socket.emit('message_sent', {
          id: message._id,
          sender: senderId,
          recipient: recipientId,
          content,
          createdAt: message.createdAt
        });

        console.log(`Message from ${senderId} to ${recipientId}`);
      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Mark message as read
    socket.on('message_read', async (data) => {
      try {
        const { messageId, senderId } = data;

        await Message.findByIdAndUpdate(messageId, {
          isRead: true,
          readAt: new Date()
        });

        // Notify sender
        const senderSocketId = onlineUsers.get(senderId);
        if (senderSocketId) {
          io.to(senderSocketId).emit('message_read_confirmation', {
            messageId
          });
        }
      } catch (error) {
        console.error('Error marking message as read:', error);
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      const { senderId, recipientId } = data;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit('user_typing', {
          userId: senderId
        });
      }
    });

    // Stop typing
    socket.on('stop_typing', (data) => {
      const { senderId, recipientId } = data;
      const recipientSocketId = onlineUsers.get(recipientId);

      if (recipientSocketId) {
        io.to(recipientSocketId).emit('user_stop_typing', {
          userId: senderId
        });
      }
    });

    // User disconnects
    socket.on('disconnect', async () => {
      try {
        const userId = socket.userId;

        if (userId) {
          // Update user status in database
          await User.findByIdAndUpdate(userId, {
            isOnline: false,
            lastSeen: new Date()
          });

          // Remove from online users
          onlineUsers.delete(userId);

          // Broadcast user offline status
          io.emit('user_status', {
            userId,
            isOnline: false,
            lastSeen: new Date()
          });

          console.log(`User ${userId} disconnected`);
        }
      } catch (error) {
        console.error('Error in disconnect:', error);
      }
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });
};

module.exports = socketHandler;
