const COLORS = ['#c8f55a', '#6dfacc', '#7c6dfa'];

export default function ReferenceRow({ index, name, score }) {
  const color = COLORS[index] || '#888';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
      <div style={{ flex: 1, fontSize: 13, color: 'var(--text)' }}>{name}</div>
      <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color, fontWeight: 500 }}>{score}%</div>
    </div>
  );
}
