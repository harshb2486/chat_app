import React, { useState } from 'react';
import '../styles/ChatWindow.css';

const ChatWindow = ({ selectedUser, messages, currentUser, onSendMessage }) => {
  const [messageInput, setMessageInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (messageInput.trim()) {
      onSendMessage(messageInput);
      setMessageInput('');
    }
  };

  if (!selectedUser) {
    return (
      <div className="chat-window empty">
        <div className="empty-state">Select a user to start chatting</div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-header-user">
        <div className="user-header-info">
          <h3>{selectedUser.username}</h3>
          <span className={`status ${selectedUser.isOnline ? 'online' : 'offline'}`}>
            {selectedUser.isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="no-messages">No messages yet. Start a conversation!</div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.sender === currentUser?.id ? 'sent' : 'received'}`}
            >
              <div className="message-content">{msg.content}</div>
              <div className="message-time">
                {new Date(msg.createdAt).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="message-input-form">
        <input
          type="text"
          placeholder="Type a message..."
          value={messageInput}
          onChange={(e) => setMessageInput(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatWindow;
