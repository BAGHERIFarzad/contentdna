export default function DNALogo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M11 3 Q16 9 11 16 Q6 23 11 29" stroke="#c8f55a" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M21 3 Q16 9 21 16 Q26 23 21 29" stroke="#7c6dfa" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <line x1="11.5" y1="8.5" x2="20.5" y2="8.5" stroke="#c8f55a" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <line x1="9.5" y1="13.5" x2="22.5" y2="13.5" stroke="#6dfacc" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <line x1="9.5" y1="18.5" x2="22.5" y2="18.5" stroke="#6dfacc" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <line x1="11.5" y1="23.5" x2="20.5" y2="23.5" stroke="#7c6dfa" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
    </svg>
  );
}
