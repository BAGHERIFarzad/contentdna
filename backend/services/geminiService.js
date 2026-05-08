const axios = require('axios');

const ANALYSIS_PROMPT = `You are ContentDNA, an expert creative analyst specializing in media fingerprinting.
Analyze the provided media content carefully and return ONLY a valid JSON object with this exact structure.
No markdown, no explanation, no text outside the JSON:

{
  "dnaScore": <number 0-100, overall creative distinctiveness score>,
  "mood": {
    "energetic": <number 0-100>,
    "optimistic": <number 0-100>,
    "cinematic": <number 0-100>,
    "melancholic": <number 0-100>,
    "intense": <number 0-100>
  },
  "pacing": {
    "cutRate": "<Slow|Medium|Fast|Very Fast>",
    "tempo": <number bpm estimate or null if not applicable>,
    "visualDensity": "<Low|Medium|High|Very High>"
  },
  "styleTags": [<array of 5-8 short lowercase style descriptor strings>],
  "colorPalette": {
    "dominant": "<dominant color name>",
    "tone": "<Warm|Cool|Neutral|Contrasted>",
    "saturation": "<Muted|Balanced|Vivid>"
  },
  "creativeReferences": [
    { "name": "<well-known creative reference name>", "matchScore": <number 0-100> },
    { "name": "<well-known creative reference name>", "matchScore": <number 0-100> },
    { "name": "<well-known creative reference name>", "matchScore": <number 0-100> }
  ],
  "targetAudience": {
    "ageRange": "<e.g. 18-34>",
    "lifestyle": "<one word descriptor>",
    "platform": "<TikTok|Instagram|YouTube|LinkedIn|TV>"
  },
  "summary": "<2-3 sentence creative analysis in plain language, insightful and specific>"
}`;

/**
 * Analyze media using Google Gemini Vision API (free tier).
 * Falls back to rich mock data if no API key is set.
 */
async function analyzeWithGemini(processed, file) {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
    console.log('⚠️  No Gemini API key — using mock analysis (dev mode)');
    return getMockAnalysis(file);
  }

  // Build Gemini parts array
  const parts = [];

  // Add all extracted frames as inline images
  for (const frame of processed.frames) {
    parts.push({
      inlineData: {
        mimeType: frame.mimeType,
        data: frame.base64
      }
    });
  }

  // Add media context + prompt
  const mediaContext = processed.metadata
    ? `Media technical info: ${JSON.stringify(processed.metadata, null, 0)}. `
    : '';

  parts.push({
    text: `${mediaContext}This is a ${processed.type} file named "${file.originalname}". ${ANALYSIS_PROMPT}`
  });

  const model = 'gemini-1.5-flash'; // Free tier, fast, strong vision
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`;

  const response = await axios.post(
    url,
    {
      contents: [{ parts }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json'
      }
    },
    {
      headers: { 'Content-Type': 'application/json' },
      timeout: 60000
    }
  );

  const candidate = response.data.candidates?.[0];
  if (!candidate) throw new Error('No response from Gemini');

  return candidate.content.parts[0].text;
}

// Rich mock data for dev/demo — varies by file type for realism
function getMockAnalysis(file) {
  const isVideo = file.mimetype?.startsWith('video/');
  const isAudio = file.mimetype?.startsWith('audio/');

  if (isVideo) {
    return JSON.stringify({
      dnaScore: 91,
      mood: { energetic: 88, optimistic: 72, cinematic: 79, melancholic: 15, intense: 83 },
      pacing: { cutRate: 'Very Fast', tempo: 132, visualDensity: 'Very High' },
      styleTags: ['dynamic motion', 'high contrast', 'urban texture', 'bold color', 'fast cuts', 'kinetic energy', 'aspirational'],
      colorPalette: { dominant: 'Electric Blue', tone: 'Cool', saturation: 'Vivid' },
      creativeReferences: [
        { name: 'Red Bull "Give You Wings" campaign series', matchScore: 89 },
        { name: 'Nike Training Club app promo 2023', matchScore: 77 },
        { name: 'GoPro Hero athlete POV content', matchScore: 68 }
      ],
      targetAudience: { ageRange: '16-28', lifestyle: 'Active', platform: 'TikTok' },
      summary: 'A kinetic, adrenaline-driven video piece with rapid visual sequencing that signals extreme sport or fitness branding. The cool, high-saturation palette combined with very fast pacing creates an immersive, almost overwhelming energy. Most aligned with Red Bull\'s signature approach to athlete storytelling.'
    });
  }

  if (isAudio) {
    return JSON.stringify({
      dnaScore: 78,
      mood: { energetic: 65, optimistic: 58, cinematic: 82, melancholic: 44, intense: 61 },
      pacing: { cutRate: 'Medium', tempo: 98, visualDensity: 'Low' },
      styleTags: ['atmospheric', 'layered production', 'emotive', 'cinematic score', 'dynamic range', 'orchestral elements'],
      colorPalette: { dominant: 'Deep Indigo', tone: 'Cool', saturation: 'Muted' },
      creativeReferences: [
        { name: 'Hans Zimmer — Interstellar OST', matchScore: 84 },
        { name: 'Ludovico Einaudi ambient works', matchScore: 71 },
        { name: 'Trent Reznor & Atticus Ross film scores', matchScore: 63 }
      ],
      targetAudience: { ageRange: '25-45', lifestyle: 'Intellectual', platform: 'YouTube' },
      summary: 'A layered, atmospheric audio piece with strong cinematic qualities and emotional depth. The dynamic range and orchestral elements suggest high-production film or documentary scoring. The melancholic undertone paired with measured pacing aligns closest to Hans Zimmer\'s signature tension-building style.'
    });
  }

  // Default: image
  return JSON.stringify({
    dnaScore: 87,
    mood: { energetic: 82, optimistic: 71, cinematic: 65, melancholic: 18, intense: 74 },
    pacing: { cutRate: 'Fast', tempo: null, visualDensity: 'High' },
    styleTags: ['high contrast', 'bold typography', 'warm palette', 'natural light', 'product focus', 'urban setting', 'aspirational'],
    colorPalette: { dominant: 'Golden Amber', tone: 'Warm', saturation: 'Vivid' },
    creativeReferences: [
      { name: 'Nike "Just Do It" 2022 campaign', matchScore: 91 },
      { name: 'Apple "Shot on iPhone" series', matchScore: 78 },
      { name: 'Red Bull athlete content (2023)', matchScore: 65 }
    ],
    targetAudience: { ageRange: '18-34', lifestyle: 'Urban', platform: 'Instagram' },
    summary: 'This image carries the visual DNA of premium lifestyle branding — warm golden tones, bold compositional confidence, and a clean aspirational energy. The high contrast and natural light suggest authenticity-first storytelling. Most aligned with Nike\'s emotional directness and Apple\'s product-as-lifestyle philosophy.'
  });
}

module.exports = { analyzeWithGemini };
