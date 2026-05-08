import { useState, useRef, useCallback } from 'react';
import axios from 'axios';
import DNALogo from '../components/DNALogo.jsx';

export default function UploadPage({ onResult }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState('');
  const inputRef = useRef();

  const ACCEPTED = 'image/jpeg,image/png,image/webp,video/mp4,video/webm,audio/mpeg,audio/wav,audio/ogg';

  const handleFile = useCallback((f) => {
    setError(null);
    setFile(f);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError(null);

    const steps = [
      'Preprocessing media...',
      'Extracting visual features...',
      'Querying Qwen-VL on AMD MI300X...',
      'Building your ContentDNA...'
    ];
    let i = 0;
    setProgress(steps[0]);
    const interval = setInterval(() => {
      i = Math.min(i + 1, steps.length - 1);
      setProgress(steps[i]);
    }, 2500);

    try {
      const form = new FormData();
      form.append('media', file);
      const { data } = await axios.post('/api/analyze', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      clearInterval(interval);
      onResult(data.dna, file);
    } catch (err) {
      clearInterval(interval);
      setError(err.response?.data?.error || 'Analysis failed. Please try again.');
      setLoading(false);
    }
  }

  const fileIcon = file
    ? file.type.startsWith('image/') ? '🖼️'
    : file.type.startsWith('video/') ? '🎬'
    : '🎵'
    : null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>

      {/* Background grid */}
      <div style={{ position: 'fixed', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />

      {/* Glow */}
      <div style={{ position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(124,109,250,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 640 }}>

        {/* Logo */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '3rem', justifyContent: 'center' }}>
          <DNALogo size={36} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>
              Content<span style={{ color: 'var(--accent)' }}>DNA</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}>
              CREATIVE FINGERPRINT ENGINE
            </div>
          </div>
        </div>

        {/* Headline */}
        <div className="fade-up-2" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 12 }}>
            What's the DNA<br />of your content?
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 15, maxWidth: 420, margin: '0 auto' }}>
            Upload any image, video, or audio. Get a deep creative analysis — mood, style, pacing, audience, and cultural references — powered by AMD MI300X.
          </p>
        </div>

        {/* Drop zone */}
        <div className="fade-up-3">
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onClick={() => !file && inputRef.current.click()}
            style={{
              border: `1.5px dashed ${dragging ? 'var(--accent)' : file ? 'var(--accent2)' : 'var(--border-accent)'}`,
              borderRadius: 16,
              padding: '3rem 2rem',
              textAlign: 'center',
              cursor: file ? 'default' : 'pointer',
              background: dragging ? 'rgba(200,245,90,0.04)' : file ? 'rgba(124,109,250,0.04)' : 'var(--bg2)',
              transition: 'all 0.2s ease',
              position: 'relative'
            }}
          >
            <input ref={inputRef} type="file" accept={ACCEPTED} style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />

            {file ? (
              <div>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{fileIcon}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent2)', marginBottom: 4 }}>
                  {file.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {(file.size / 1024 / 1024).toFixed(1)} MB · {file.type}
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  remove
                </button>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: 36, marginBottom: 12, opacity: 0.5 }}>⬆</div>
                <div style={{ fontWeight: 500, marginBottom: 6 }}>Drop your media here</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  or click to browse · image, video, audio · up to 100MB
                </div>
              </div>
            )}
          </div>

          {/* Analyze button */}
          <button
            onClick={analyze}
            disabled={!file || loading}
            style={{
              width: '100%',
              marginTop: 16,
              padding: '16px',
              background: file && !loading ? 'var(--accent)' : 'var(--bg3)',
              color: file && !loading ? '#0a0a0a' : 'var(--text-muted)',
              border: 'none',
              borderRadius: 12,
              fontFamily: 'var(--font-display)',
              fontSize: 16,
              fontWeight: 700,
              cursor: file && !loading ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s ease',
              letterSpacing: '-0.01em'
            }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.2)', borderTopColor: 'var(--text)', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                {progress}
              </span>
            ) : '→ Analyze ContentDNA'}
          </button>

          {error && (
            <div style={{ marginTop: 12, padding: '12px 16px', background: 'rgba(250,109,109,0.1)', border: '1px solid rgba(250,109,109,0.3)', borderRadius: 8, fontSize: 13, color: 'var(--accent3)' }}>
              {error}
            </div>
          )}
        </div>

        {/* Footer badges */}
        <div className="fade-up-4" style={{ marginTop: '2.5rem', display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['AMD Instinct MI300X', 'Qwen-VL', 'ROCm', 'Vision + Audio + Video'].map(t => (
            <span key={t} style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: 20 }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
