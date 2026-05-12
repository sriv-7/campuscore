// 1. All imports at the top
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
 add this import here

// 2. dotenv and connectDB
dotenv.config();
connectDB();

// 3. app must be declared BEFORE any app.get/app.use
const app = express();

// 4. THEN your test route

const httpServer = http.createServer(app);

export const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

export const connectedUsers = {};

io.on('connection', (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  socket.on('join', (userId) => {
    socket.join(userId);
    connectedUsers[userId] = socket.id;
    console.log(`👤 User ${userId} joined their room`);
  });

  socket.on('disconnect', () => {
    const userId = Object.keys(connectedUsers).find(
      (id) => connectedUsers[id] === socket.id
    );
    if (userId) delete connectedUsers[userId];
    console.log(`🔌 Socket disconnected: ${socket.id}`);
  });
});

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// Routes go here as we build each phase

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    project: 'CampusCore',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`🚀 CampusCore API running on port ${PORT} [${process.env.NODE_ENV}]`);
});