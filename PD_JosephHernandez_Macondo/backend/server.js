require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = require('./config/db');
db.connect(err => {
  if (err) {
    console.error('Database connection failed: ' + err.stack);
    return;
  }
  console.log('Connected to database');
});

// Routes
const transactionRoutes = require('./routes/transactionRoutes');
const bulkLoadRoutes = require('./routes/bulkLoadRoutes');

app.use('/api/transactions', transactionRoutes);
app.use('/api/bulk', bulkLoadRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});