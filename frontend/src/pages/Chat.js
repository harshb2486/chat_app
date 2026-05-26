import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import { authService, messageService } from '../services/api';
import UserList from '../components/UserList';
import ChatWindow from '../components/ChatWindow';
import '../styles/Chat.css';

const Chat = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch current user and all users
    const fetchUsers = async () => {
      try {
        const profileRes = await authService.getProfile(token);
        setCurrentUser(profileRes.data.user);

        const usersRes = await authService.getAllUsers(token);
        const allUsers = usersRes.data.users;
        setUsers(allUsers);

        const defaultUser = allUsers.find(user => !user.self);
        if (defaultUser) {
          setSelectedUser(defaultUser);
          const res = await messageService.getMessages(defaultUser.id, token);
          setMessages(res.data.messages || []);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error fetching users:', error);
        navigate('/login');
      }
    };

    fetchUsers();

    // Initialize Socket.io
    const newSocket = io('http://localhost:5000', {
      auth: { token }
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      const userId = JSON.parse(localStorage.getItem('user')).id;
      newSocket.emit('user_join', userId);
    });

    newSocket.on('user_status', (data) => {
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === data.userId
            ? { ...user, isOnline: data.isOnline, lastSeen: data.lastSeen }
            : user
        )
      );
    });

    newSocket.on('receive_message', (message) => {
      // Append message when it involves the current user
      if (!currentUser) return;
      const currId = currentUser.id;
      if (message.sender === currId || message.recipient === currId) {
        setMessages(prev => [...prev, message]);
      }
    });

    newSocket.on('user_typing', (data) => {
      // Handle typing indicator
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [token, navigate]);

  const handleSelectUser = async (user) => {
    setSelectedUser(user);
    try {
      const res = await messageService.getMessages(user.id, token);
      setMessages(res.data.messages || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async (content) => {
    if (!selectedUser || !currentUser) return;

    const messageData = {
      recipientId: selectedUser.id,
      content
    };

      try {
        // Send via socket (server will persist)
        socket.emit('send_message', {
          senderId: currentUser.id,
          recipientId: selectedUser.id,
          content
        });

        // Optimistically update local messages
        setMessages(prev => [...prev, {
          sender: currentUser.id,
          recipient: selectedUser.id,
          content,
          createdAt: new Date(),
          isRead: false
        }]);
      } catch (error) {
        console.error('Error sending message:', error);
      }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>Chat App</h1>
        <div className="user-info">
          {currentUser && <span>{currentUser.username}</span>}
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>
      <div className="chat-main">
        <UserList users={users} onSelectUser={handleSelectUser} selectedUser={selectedUser} />
        <ChatWindow
          selectedUser={selectedUser}
          messages={messages}
          currentUser={currentUser}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
};

export default Chat;
