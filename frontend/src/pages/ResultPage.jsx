import DNALogo from '../components/DNALogo.jsx';
import MoodBar from '../components/MoodBar.jsx';
import ScoreRing from '../components/ScoreRing.jsx';
import ReferenceRow from '../components/ReferenceRow.jsx';

export default function ResultPage({ dna, file, onReset }) {
  const { meta, dnaScore, mood, pacing, styleTags, colorPalette, creativeReferences, targetAudience, summary } = dna;

  const moodColors = {
    energetic: '#c8f55a',
    optimistic: '#6dfacc',
    cinematic: '#7c6dfa',
    melancholic: '#6db8fa',
    intense: '#fa6d6d'
  };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', maxWidth: 780, margin: '0 auto', position: 'relative' }}>

      {/* Background */}
      <div style={{ position: 'fixed', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <DNALogo size={28} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800 }}>
              Content<span style={{ color: 'var(--accent)' }}>DNA</span>
            </span>
          </div>
          <button onClick={onReset} style={{ fontSize: 13, color: 'var(--text-muted)', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
            ← Analyze another
          </button>
        </div>

        {/* File + Score hero */}
        <div className="fade-up-2" style={{ display: 'flex', alignItems: 'center', gap: 20, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: '1.5rem', marginBottom: 16 }}>
          <ScoreRing score={dnaScore} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent2)', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {meta.filename}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
              {meta.mimetype} · {(meta.filesize / 1024 / 1024).toFixed(1)}MB · analyzed in {(meta.processingTimeMs / 1000).toFixed(1)}s
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Badge label={meta.gpu} color="var(--accent)" />
              <Badge label={meta.model.split('/')[1]} color="var(--accent2)" />
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="fade-up-3" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: '1.25rem 1.5rem', marginBottom: 16 }}>
          <SectionLabel>AI Summary</SectionLabel>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{summary}</p>
        </div>

        {/* 2-col grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16, marginBottom: 16 }}>

          {/* Mood */}
          <Card label="Mood profile">
            {Object.entries(mood).map(([key, val]) => (
              <MoodBar key={key} label={key} value={val} color={moodColors[key] || 'var(--accent)'} />
            ))}
          </Card>

          {/* Pacing */}
          <Card label="Pacing & rhythm">
            <StatRow label="Cut rate" value={pacing.cutRate} />
            {pacing.tempo && <StatRow label="Audio tempo" value={`${pacing.tempo} bpm`} />}
            <StatRow label="Visual density" value={pacing.visualDensity} />
            <div style={{ marginTop: 16 }}>
              <SectionLabel>Color palette</SectionLabel>
              <StatRow label="Dominant" value={colorPalette.dominant} />
              <StatRow label="Tone" value={colorPalette.tone} />
              <StatRow label="Saturation" value={colorPalette.saturation} />
            </div>
          </Card>

        </div>

        {/* Style tags */}
        <div className="fade-up" style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: '1.25rem 1.5rem', marginBottom: 16 }}>
          <SectionLabel>Style fingerprint</SectionLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
            {styleTags.map((tag, i) => (
              <span key={i} style={{ fontSize: 12, fontFamily: 'var(--font-mono)', padding: '5px 12px', borderRadius: 20, background: 'var(--bg3)', border: '1px solid var(--border-accent)', color: 'var(--text-muted)' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* References */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: '1.25rem 1.5rem', marginBottom: 16 }}>
          <SectionLabel>Closest creative references</SectionLabel>
          {creativeReferences.map((ref, i) => (
            <ReferenceRow key={i} index={i} name={ref.name} score={ref.matchScore} />
          ))}
        </div>

        {/* Audience */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: '1.25rem 1.5rem', marginBottom: 16 }}>
          <SectionLabel>Target audience prediction</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 8 }}>
            <AudienceStat label="Age range" value={targetAudience.ageRange} />
            <AudienceStat label="Lifestyle" value={targetAudience.lifestyle} />
            <AudienceStat label="Best platform" value={targetAudience.platform} />
          </div>
        </div>

        {/* AMD badge footer */}
        <div style={{ textAlign: 'center', padding: '1.5rem 0', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', letterSpacing: '0.05em' }}>
          POWERED BY GEMINI 1.5 FLASH · VISION + VIDEO + AUDIO · BUILT FOR AMD DEVELOPER HACKATHON 2026
        </div>
      </div>
    </div>
  );
}

function Card({ label, children }) {
  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 16, padding: '1.25rem 1.5rem' }}>
      <SectionLabel>{label}</SectionLabel>
      {children}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
      {children}
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 500, fontFamily: 'var(--font-mono)' }}>{value}</span>
    </div>
  );
}

function Badge({ label, color }) {
  return (
    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', padding: '3px 10px', borderRadius: 20, border: `1px solid ${color}33`, color, background: `${color}11` }}>
      {label}
    </span>
  );
}

function AudienceStat({ label, value }) {
  return (
    <div style={{ background: 'var(--bg3)', borderRadius: 10, padding: '12px', textAlign: 'center' }}>
      <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text)', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{label}</div>
    </div>
  );
}
