export default function Mascot({ size = 160, className = '', shy = false }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={`float ${className}`} role="img" aria-label="Lumi the assistant">
      <defs>
        <linearGradient id="lumiBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" /><stop offset=".55" stopColor="#f472b6" /><stop offset="1" stopColor="#fdba74" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="48" ry="7" fill="#7c3aed" opacity=".12" />
      <path d="M100 44V22" stroke="#a78bfa" strokeWidth="6" strokeLinecap="round" />
      <circle cx="100" cy="18" r="10" fill="#f472b6"><animate attributeName="r" values="8;11;8" dur="2s" repeatCount="indefinite" /></circle>
      <rect x="18" y="90" width="20" height="44" rx="10" fill="#c4b5fd" />
      <rect x="162" y="90" width="20" height="44" rx="10" fill="#fbcfe8" />
      <rect x="30" y="42" width="140" height="132" rx="60" fill="url(#lumiBody)" />
      <rect x="47" y="68" width="106" height="76" rx="36" fill="#fff" />
      {shy ? (
        <path d="M67 102q10 8 20 0M113 102q10 8 20 0" stroke="#2d1b46" strokeWidth="6" fill="none" strokeLinecap="round" />
      ) : (
        <g fill="#2d1b46">
          <ellipse className="blink" cx="77" cy="101" rx="8" ry="11" />
          <ellipse className="blink" cx="123" cy="101" rx="8" ry="11" />
          <circle cx="80" cy="97" r="3" fill="#fff" /><circle cx="126" cy="97" r="3" fill="#fff" />
        </g>
      )}
      <ellipse cx="62" cy="120" rx="8" ry="5" fill="#f9a8d4" />
      <ellipse cx="138" cy="120" rx="8" ry="5" fill="#f9a8d4" />
      <path d="M86 122q14 13 28 0" stroke="#2d1b46" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
