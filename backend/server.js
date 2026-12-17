require('dotenv').config();
const dns = require('dns');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Some internet providers fail to look up MongoDB addresses, so use Google DNS
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
app.use(cors());          // lets the React app call this server
app.use(express.json());  // reads JSON sent in requests
app.use('/api/products', require('./routes/products'));

const PORT = process.env.PORT || 5000;

// Connect to the database first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection failed:', err.message));
