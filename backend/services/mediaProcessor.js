const ffmpeg = require('fluent-ffmpeg');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

/**
 * Preprocess uploaded media for Qwen-VL input.
 * - Image: resize + base64
 * - Video: extract 3 key frames + base64
 * - Audio: extract waveform description via ffmpeg metadata
 */
async function preprocessMedia(file) {
  const { mimetype, path: filePath } = file;

  if (mimetype.startsWith('image/')) {
    return preprocessImage(filePath);
  } else if (mimetype.startsWith('video/')) {
    return preprocessVideo(filePath);
  } else if (mimetype.startsWith('audio/')) {
    return preprocessAudio(filePath);
  }

  throw new Error('Unsupported media type');
}

async function preprocessImage(filePath) {
  const buffer = await sharp(filePath)
    .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer();

  return {
    type: 'image',
    frames: [{ base64: buffer.toString('base64'), mimeType: 'image/jpeg' }]
  };
}

async function preprocessVideo(filePath) {
  const framesDir = `${filePath}_frames`;
  fs.mkdirSync(framesDir, { recursive: true });

  // Extract 3 frames: at 10%, 50%, 90% of duration
  await new Promise((resolve, reject) => {
    ffmpeg(filePath)
      .on('end', resolve)
      .on('error', reject)
      .screenshots({
        count: 3,
        folder: framesDir,
        filename: 'frame-%i.jpg',
        size: '1024x?'
      });
  });

  const frameFiles = fs.readdirSync(framesDir).filter(f => f.endsWith('.jpg'));
  const frames = frameFiles.map(f => {
    const buffer = fs.readFileSync(path.join(framesDir, f));
    return { base64: buffer.toString('base64'), mimeType: 'image/jpeg' };
  });

  // Get video metadata
  const metadata = await getMediaMetadata(filePath);

  return { type: 'video', frames, metadata };
}

async function preprocessAudio(filePath) {
  const metadata = await getMediaMetadata(filePath);
  // For audio: we pass metadata + request Qwen to analyze sonic qualities
  return { type: 'audio', frames: [], metadata };
}

function getMediaMetadata(filePath) {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (err, data) => {
      if (err) return reject(err);
      const { duration, bit_rate, size } = data.format;
      const videoStream = data.streams.find(s => s.codec_type === 'video');
      const audioStream = data.streams.find(s => s.codec_type === 'audio');
      resolve({
        duration: Math.round(duration),
        bitrate: bit_rate,
        video: videoStream ? { fps: videoStream.r_frame_rate, resolution: `${videoStream.width}x${videoStream.height}` } : null,
        audio: audioStream ? { codec: audioStream.codec_name, sampleRate: audioStream.sample_rate, channels: audioStream.channels } : null
      });
    });
  });
}

module.exports = { preprocessMedia };
