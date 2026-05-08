const express = require('express');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

const { preprocessMedia } = require('../services/mediaProcessor');
const { analyzeWithGemini } = require('../services/geminiService');
const { parseAnalysis } = require('../utils/parseAnalysis');

// Multer config — accept image, video, audio
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, `${uuidv4()}-${file.originalname}`)
});

const fileFilter = (req, file, cb) => {
  const allowed = /image\/(jpeg|png|webp|gif)|video\/(mp4|webm|mov)|audio\/(mpeg|wav|ogg|mp4)/;
  allowed.test(file.mimetype) ? cb(null, true) : cb(new Error('Unsupported file type'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: (process.env.MAX_FILE_SIZE_MB || 100) * 1024 * 1024 }
});

// POST /api/analyze
router.post('/', upload.single('media'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const startTime = Date.now();

  try {
    // Step 1: Preprocess media → extract frames/waveform for Qwen
    const processed = await preprocessMedia(req.file);

    // Step 2: Send to Qwen-VL on AMD cloud
    const rawAnalysis = await analyzeWithGemini(processed, req.file);

    // Step 3: Parse into structured ContentDNA result
    const dna = parseAnalysis(rawAnalysis, req.file, Date.now() - startTime);

    res.json({ success: true, dna });
  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
