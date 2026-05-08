require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const analyzeRouter = require('./routes/analyze');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

// Ensure uploads dir exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// Routes
app.use('/api/analyze', analyzeRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', model: process.env.MODEL_ID, timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`ContentDNA backend running on http://localhost:${PORT}`);
});
