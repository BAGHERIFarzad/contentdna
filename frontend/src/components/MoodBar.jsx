export default function MoodBar({ label, value, color }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'capitalize' }}>{label}</span>
        <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{value}%</span>
      </div>
      <div style={{ height: 4, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${value}%`,
          background: color,
          borderRadius: 2,
          animation: 'barGrow 0.8s ease forwards'
        }} />
      </div>
    </div>
  );
}
