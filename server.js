require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./backend/src/config/database');

const authRoutes = require('./backend/src/routes/auth');
const projectRoutes = require('./backend/src/routes/projects');

const app = express();

const PORT = process.env.PORT || 3000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';

// Middleware
app.use(express.json());
app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

// Simple health check
app.get('/', (req, res) => {
  res.send('VALP Solutions API is running');
});

// Connect to DB and start server
const startServer = async () => {
  try {
    await connectDB();
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;