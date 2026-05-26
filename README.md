# Real-Time Chat Application

A modern, full-stack real-time chat application built with Node.js, Express, Socket.io, React, and MongoDB. Features user authentication, online/offline status tracking, and instant message delivery.

## Features

- **User Authentication**: Register, login, and secure session management with JWT tokens
- **Real-Time Messaging**: Instant message delivery using Socket.io
- **Online/Offline Status**: Real-time user status tracking
- **User List**: View all registered users with their online status
- **Message History**: Store and retrieve messages from MongoDB
- **Responsive UI**: Clean, modern user interface with smooth interactions

## Project Structure

```
chat_app/
├── backend/                    # Node.js/Express server
│   ├── controllers/
│   │   ├── authController.js  # User authentication logic
│   │   └── messageController.js # Message handling
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── Message.js         # Message schema
│   ├── middlewares/
│   │   ├── auth.js            # JWT authentication middleware
│   │   └── validation.js      # Request validation
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   └── messages.js        # Message routes
│   ├── sockets/
│   │   └── socketHandler.js   # Socket.io event handlers
│   ├── server.js              # Main server file
│   ├── package.json
│   ├── .env                   # Environment variables
│   └── .env.example           # Example environment file
│
└── frontend/                   # React client
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── UserList.js    # User list component
    │   │   └── ChatWindow.js  # Chat interface component
    │   ├── pages/
    │   │   ├── Login.js       # Login page
    │   │   ├── Register.js    # Registration page
    │   │   └── Chat.js        # Main chat page
    │   ├── services/
    │   │   └── api.js         # API service methods
    │   ├── styles/
    │   │   ├── Auth.css       # Authentication page styles
    │   │   ├── Chat.css       # Chat page styles
    │   │   ├── ChatWindow.css # Chat window styles
    │   │   └── UserList.css   # User list styles
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation & Setup

### 1. Clone and Navigate to Backend

```bash
cd chat_app/backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory (use `.env.example` as reference):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat_app
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 3. Start MongoDB

Make sure MongoDB is running:

```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas for cloud database:
- Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Update `MONGODB_URI` in `.env` with your connection string

### 4. Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

### 5. Setup Frontend

In a new terminal, navigate to frontend:

```bash
cd chat_app/frontend
npm install
```

### 6. Start Frontend Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (requires token)
- `GET /api/auth/users` - Get all users (requires token)

### Messages
- `GET /api/messages/:recipientId` - Get messages with a user (requires token)
- `POST /api/messages` - Send a message (requires token)
- `PUT /api/messages/read` - Mark messages as read (requires token)

## Socket.io Events

### Client to Server
- `user_join` - Emit when user connects
- `send_message` - Send a message in real-time
- `message_read` - Mark message as read
- `typing` - User is typing indicator
- `stop_typing` - User stopped typing

### Server to Client
- `user_status` - User online/offline status update
- `receive_message` - New message received
- `message_sent` - Message sent confirmation
- `message_read_confirmation` - Message read confirmation
- `user_typing` - Another user is typing
- `user_stop_typing` - Another user stopped typing

## Usage

1. **Register**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Select User**: Click on a user from the contact list to start chatting
4. **Send Message**: Type your message and press Send button or Enter key
5. **Real-Time Updates**: See messages appear instantly and user status changes

## Technologies Used

### Backend
- **Express.js**: Web framework
- **Socket.io**: Real-time bidirectional communication
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin resource sharing

### Frontend
- **React**: UI library
- **React Router**: Client-side routing
- **Socket.io-client**: Real-time client
- **Axios**: HTTP client
- **CSS3**: Styling

### Database
- **MongoDB**: NoSQL database

## Security Notes

1. Change the `JWT_SECRET` in production to a strong, random value
2. Use environment variables for sensitive information
3. Implement rate limiting for API endpoints
4. Use HTTPS in production
5. Add input validation and sanitization
6. Enable MongoDB authentication in production

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB credentials if using Atlas

### CORS Errors
- Ensure backend `CORS_ORIGIN` matches frontend URL
- Check Socket.io CORS configuration in `server.js`

### Port Already in Use
- Change `PORT` in `.env` (e.g., 5001)
- Or kill the process using the port

### Frontend Can't Connect to Backend
- Verify backend is running on correct port
- Check `CORS_ORIGIN` environment variable
- Ensure backend URL in `api.js` is correct

## Future Enhancements

- Group chat functionality
- Message search
- File/image sharing
- Voice/video calling
- Message reactions
- User profiles with avatars
- Read receipts
- Message edit/delete
- Push notifications

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues and questions, please create an issue in the repository or contact the development team.

---

**Happy Chatting! 🚀**
