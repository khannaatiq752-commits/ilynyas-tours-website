require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
console.log('DEBUG ADMIN_KEY:', JSON.stringify(process.env.ADMIN_KEY));
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---------- MongoDB Connection ----------
const MONGODB_URI = process.env.MONGODB_URI;
console.log('DEBUG ADMIN_KEY:', JSON.stringify(process.env.ADMIN_KEY));

if (!MONGODB_URI) {
  console.warn('WARNING: MONGODB_URI not set. Add it in your .env file (see .env.example)');
} else {
  mongoose
    .connect(MONGODB_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch((err) => console.error('❌ MongoDB connection error:', err.message));
}

// ---------- Schema ----------
const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  destination: { type: String },
  message: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const Inquiry = mongoose.model('Inquiry', inquirySchema);

// ---------- Routes ----------

// Save a new inquiry (called by the contact form)
app.post('/api/inquiry', async (req, res) => {
  try {
    const { name, phone, destination, message } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone number are required.' });
    }

    const inquiry = new Inquiry({ name, phone, destination, message });
    await inquiry.save();

    res.status(201).json({ success: true, message: 'Inquiry submitted successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// View all inquiries (protected with a simple admin key so only you can see data)
// Usage: https://yourdomain.com/api/inquiries?key=YOUR_ADMIN_KEY
app.get('/api/inquiries', async (req, res) => {
  try {
    const { key } = req.query;
    if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// Health check (useful for free hosting platforms to confirm app is alive)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', dbConnected: mongoose.connection.readyState === 1 });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));