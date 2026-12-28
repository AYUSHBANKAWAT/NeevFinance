export function HeroAtmosphere() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <radialGradient id="skyWashLeft" cx="16%" cy="18%" r="48%">
          <stop offset="0%" stopColor="#e8ecff" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#f5f7ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="skyWashRight" cx="86%" cy="28%" r="44%">
          <stop offset="0%" stopColor="#efe9ff" stopOpacity="0.82" />
          <stop offset="62%" stopColor="#f5f7fc" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="skyGridLine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4e5df0" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#4e5df0" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="760" fill="#ffffff" />
      <rect width="1440" height="760" fill="url(#skyWashLeft)" />
      <rect width="1440" height="760" fill="url(#skyWashRight)" />

      {[160, 320, 480, 640, 800, 960, 1120, 1280].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="760" stroke="url(#skyGridLine)" strokeWidth="1" />
      ))}

      <circle cx="1180" cy="140" r="240" fill="none" stroke="#4e5df0" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="240" cy="580" r="300" fill="none" stroke="#7c5ce6" strokeOpacity="0.07" strokeWidth="1" />
    </svg>
  );
}

export function GlobalHorizonVisual() {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl"
      style={{ backgroundColor: 'var(--surface-ink)' }}
    >
      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        role="img"
        aria-label="Stylized meridian arcs linking global financial hubs with India"
      >
        <defs>
          <radialGradient id="globeWash" cx="56%" cy="52%" r="60%">
            <stop offset="0%" stopColor="#242b6e" stopOpacity="1" />
            <stop offset="100%" stopColor="#00043a" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#globeWash)" />

        {[80, 140, 200, 260, 320].map((y) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#b7c2ff" strokeOpacity="0.1" strokeWidth="1" />
        ))}

        <circle cx="385" cy="215" r="145" fill="none" stroke="#4e5df0" strokeOpacity="0.3" strokeWidth="1" />
        <circle cx="385" cy="215" r="95" fill="none" stroke="#b7c2ff" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="385" cy="215" r="44" fill="none" stroke="#8b5cf6" strokeOpacity="0.4" strokeWidth="1" />

        <path d="M 118 118 Q 255 68 385 215" fill="none" stroke="#8b5cf6" strokeWidth="1.75" strokeOpacity="0.85" />
        <path d="M 248 145 Q 320 130 385 215" fill="none" stroke="#b7c2ff" strokeWidth="1.3" strokeOpacity="0.65" />
        <path d="M 526 258 Q 470 205 385 215" fill="none" stroke="#4e5df0" strokeWidth="1.75" strokeOpacity="0.85" />
        <path d="M 176 286 Q 285 292 385 215" fill="none" stroke="#b7c2ff" strokeWidth="1.3" strokeOpacity="0.45" />

        <circle cx="118" cy="118" r="4" fill="#ffffff" />
        <circle cx="248" cy="145" r="3.5" fill="#b7c2ff" />
        <circle cx="176" cy="286" r="3.5" fill="#b7c2ff" />
        <circle cx="526" cy="258" r="4" fill="#ffffff" />
        <circle cx="385" cy="215" r="6" fill="#4e5df0" />
        <circle cx="385" cy="215" r="14" fill="none" stroke="#b7c2ff" strokeOpacity="0.55" />

        <text x="118" y="102" fill="#ffffff" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          London
        </text>
        <text x="234" y="129" fill="#b7c2ff" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="500">
          Dubai
        </text>
        <text x="128" y="314" fill="#b7c2ff" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="500">
          New York
        </text>
        <text x="488" y="286" fill="#ffffff" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          Singapore
        </text>
        <text x="336" y="250" fill="#b7c2ff" fontSize="14" fontFamily="Manrope, sans-serif" fontWeight="700">
          Mumbai / GIFT City
        </text>
      </svg>
    </div>
  );
}

export function GovernanceVisual() {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl"
      style={{ backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-card)' }}
    >
      <svg
        viewBox="0 0 600 450"
        className="h-full w-full"
        role="img"
        aria-label="Layered concentric framework illustrating wealth governance and asset allocation"
      >
        <rect width="600" height="450" fill="#f5f6f9" />

        {[90, 180, 270, 360].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#dfe4f0" strokeWidth="1" />
        ))}
        {[120, 240, 360, 480].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2={450} stroke="#dfe4f0" strokeWidth="1" />
        ))}

        <rect x="88" y="274" width="424" height="86" rx="10" fill="#000652" />
        <rect x="128" y="182" width="344" height="78" rx="10" fill="#242b6e" />
        <rect x="176" y="96" width="248" height="72" rx="10" fill="#4e5df0" />

        <text x="116" y="324" fill="#ffffff" fontSize="15" fontFamily="Manrope, sans-serif" fontWeight="600">
          Governance, estate continuity and tax discipline
        </text>
        <text x="156" y="227" fill="#ffffff" fontSize="15" fontFamily="Manrope, sans-serif" fontWeight="600">
          Strategic asset allocation and risk controls
        </text>
        <text x="206" y="138" fill="#ffffff" fontSize="15" fontFamily="Manrope, sans-serif" fontWeight="600">
          Open-architecture investments
        </text>
      </svg>
    </div>
  );
}
