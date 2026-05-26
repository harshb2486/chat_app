# Quick Start Guide

## Get Your Chat App Running in 5 Minutes

### Prerequisites
- Node.js installed
- MongoDB running (local or Atlas)

### Step 1: Setup Backend
```bash
cd chat_app/backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat_app
JWT_SECRET=any_secret_key_here
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

Start server:
```bash
npm run dev
```
✅ Backend running on http://localhost:5000

### Step 2: Setup Frontend
In a new terminal:
```bash
cd chat_app/frontend
npm install
npm start
```
✅ Frontend opens at http://localhost:3000

### Step 3: Start Using
1. Go to http://localhost:3000
2. Click "Sign up" and create an account
3. Create a second account or open another browser tab
4. Start chatting in real-time!

## Key Files
- **Backend**: `backend/server.js` - Main server entry point
- **Frontend**: `frontend/src/pages/Chat.js` - Main chat page
- **Database Models**: `backend/models/User.js`, `backend/models/Message.js`
- **Real-time**: `backend/sockets/socketHandler.js` - Socket.io events

## Commands
```bash
# Backend development
cd backend && npm run dev

# Frontend development
cd frontend && npm start

# Backend production
cd backend && npm start

# Frontend build
cd frontend && npm run build
```

## Troubleshooting
- **MongoDB Connection Error**: Ensure MongoDB is running
- **CORS Error**: Check if backend and frontend URLs match in `.env`
- **Port Already in Use**: Change PORT in `.env`

Enjoy your chat app! 🚀
