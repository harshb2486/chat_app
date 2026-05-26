const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

// Load environment variables
dotenv.config();

const allowedOrigins = [
  process.env.CORS_ORIGIN || 'http://localhost:3001',
  'http://localhost:3000',
  'http://localhost:3001'
];

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = socketIO(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
const connectMongoDB = async () => {
  let mongoUri = process.env.MONGODB_URI;

  const connect = async (uri) => {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
  };

  try {
    if (!mongoUri) {
      throw new Error('MONGODB_URI not defined');
    }
    await connect(mongoUri);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.warn('MongoDB connection failed:', err.message);
    console.warn('Falling back to in-memory MongoDB');

    const mongoServer = await MongoMemoryServer.create();
    mongoUri = mongoServer.getUri();
    await connect(mongoUri);
    console.log('Connected to in-memory MongoDB');
  }
};

connectMongoDB().catch((err) => {
  console.error('Unable to initialize database:', err.message);
  process.exit(1);
});

// Routes
const authRoutes = require('./routes/auth');
const messageRoutes = require('./routes/messages');

app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Socket.io setup
require('./sockets/socketHandler')(io);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, io, server };
