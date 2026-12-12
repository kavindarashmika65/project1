const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

const PORT = process.env.PORT || 3001;
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://kavindarashmika65_db_user:a8epU8kesx2MTSTA@cluster1.mdf8hv4.mongodb.net"

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/', (req, res) => {
  res.send('LMS Backend API is running!');
});

// API Routes
app.use('/api/courses', courseRoutes);

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected Successfully!');

    app.listen(PORT, '127.0.0.1', () => {
      console.log(`Server running on http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

startServer();