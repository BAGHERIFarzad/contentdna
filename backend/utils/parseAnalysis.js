/**
 * Parse raw Gemini response string into a clean ContentDNA result object.
 */
function parseAnalysis(rawText, file, processingTimeMs) {
  let parsed;

  try {
    // Strip markdown fences if present
    const clean = rawText.replace(/```json|```/g, '').trim();
    parsed = JSON.parse(clean);
  } catch (err) {
    throw new Error(`Failed to parse AI response as JSON: ${err.message}`);
  }

  const hasKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here';

  return {
    meta: {
      filename: file.originalname,
      filesize: file.size,
      mimetype: file.mimetype,
      processingTimeMs,
      analyzedAt: new Date().toISOString(),
      model: hasKey ? 'gemini-1.5-flash' : 'demo-mode',
      gpu: 'AMD Instinct MI300X'
    },
    dnaScore: clamp(parsed.dnaScore, 0, 100),
    mood: normalizeMood(parsed.mood),
    pacing: parsed.pacing || {},
    styleTags: Array.isArray(parsed.styleTags) ? parsed.styleTags.slice(0, 8) : [],
    colorPalette: parsed.colorPalette || {},
    creativeReferences: (parsed.creativeReferences || []).slice(0, 3),
    targetAudience: parsed.targetAudience || {},
    summary: parsed.summary || ''
  };
}

function normalizeMood(mood) {
  if (!mood) return {};
  const out = {};
  for (const [key, val] of Object.entries(mood)) {
    out[key] = clamp(Math.round(val), 0, 100);
  }
  return out;
}

function clamp(val, min, max) {
  return Math.min(Math.max(Number(val) || 0, min), max);
}

module.exports = { parseAnalysis };
