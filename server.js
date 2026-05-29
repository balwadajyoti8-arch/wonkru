// 1. Core DNS Fix Configuration
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); 

// 2. Dependencies & Modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv'); // Added missing dotenv

// 3. Load Environment Variables (Must be before connecting to DB)
dotenv.config();

// 4. Initialize Express App
const app = express();

// 5. Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err));

// 6. Global Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// 7. Base Routes
app.get('/', (req, res) => {
  res.json({ message: 'MERN Backend is running! 🚀' });
});

// 8. Start Server Instance
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
