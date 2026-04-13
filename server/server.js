require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: 'http://localhost:5173', methods: ['GET', 'POST'] }
});

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// DB Connect
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/queueless_canteen')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Socket for real-time
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('join-queue', (token) => socket.join(token));
  socket.on('disconnect', () => console.log('Client disconnected'));
});

// Export io for routes
app.set('io', io);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => res.send('Queueless Canteen Backend Running!'));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server on port ${PORT}`));

module.exports = { app, io };
