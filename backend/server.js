const express = require('express');
const cors = require('cors');

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Database connection
require('./config/db');

// Authentication Routes
const authRoutes = require('./routes/authRoutes');

app.use('/api/auth', authRoutes);

// Task Routes
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/tasks', taskRoutes);

// Home Route
app.get('/', (req, res) => {
    res.send('Task Management API is Running!');
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});