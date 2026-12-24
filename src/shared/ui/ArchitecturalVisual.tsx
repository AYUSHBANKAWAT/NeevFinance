export function HeroAtmosphere() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <radialGradient id="heroGlow" cx="50%" cy="22%" r="62%">
          <stop offset="0%" stopColor="#1c4939" stopOpacity="0.88" />
          <stop offset="60%" stopColor="#0e261e" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#081712" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="brassHairline" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c8a866" stopOpacity="0" />
          <stop offset="50%" stopColor="#c8a866" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#c8a866" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="columnFade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2c5e4b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0c211a" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="760" fill="url(#heroGlow)" />

      {[120, 240, 360, 480, 600, 720, 840, 960, 1080, 1200, 1320].map((x) => (
        <line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="760"
          stroke="url(#columnFade)"
          strokeWidth="1"
        />
      ))}

      <circle cx="720" cy="690" r="540" fill="none" stroke="#c8a866" strokeOpacity="0.1" strokeWidth="1" />
      <circle cx="720" cy="690" r="410" fill="none" stroke="#b8c7c0" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="720" cy="690" r="280" fill="none" stroke="#c8a866" strokeOpacity="0.12" strokeWidth="1" />
      <line x1="160" y1="640" x2="1280" y2="640" stroke="url(#brassHairline)" strokeWidth="1" />
    </svg>
  );
}

export function GlobalHorizonVisual() {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden"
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
            <stop offset="0%" stopColor="#1b4636" stopOpacity="1" />
            <stop offset="100%" stopColor="#091a14" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#globeWash)" />

        {[80, 140, 200, 260, 320].map((y) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="#b8c7c0" strokeOpacity="0.08" strokeWidth="1" />
        ))}

        <circle cx="385" cy="215" r="145" fill="none" stroke="#c8a866" strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="385" cy="215" r="95" fill="none" stroke="#b8c7c0" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="385" cy="215" r="44" fill="none" stroke="#c8a866" strokeOpacity="0.35" strokeWidth="1" />

        <path d="M 118 118 Q 255 68 385 215" fill="none" stroke="#c8a866" strokeWidth="1.5" strokeOpacity="0.72" />
        <path d="M 248 145 Q 320 130 385 215" fill="none" stroke="#b8c7c0" strokeWidth="1.25" strokeOpacity="0.55" />
        <path d="M 526 258 Q 470 205 385 215" fill="none" stroke="#c8a866" strokeWidth="1.5" strokeOpacity="0.72" />
        <path d="M 176 286 Q 285 292 385 215" fill="none" stroke="#b8c7c0" strokeWidth="1.25" strokeOpacity="0.4" />

        <circle cx="118" cy="118" r="4" fill="#f4f6f3" />
        <circle cx="248" cy="145" r="3.5" fill="#b8c7c0" />
        <circle cx="176" cy="286" r="3.5" fill="#b8c7c0" />
        <circle cx="526" cy="258" r="4" fill="#f4f6f3" />
        <circle cx="385" cy="215" r="6" fill="#c8a866" />
        <circle cx="385" cy="215" r="14" fill="none" stroke="#c8a866" strokeOpacity="0.5" />

        <text x="118" y="102" fill="#f4f6f3" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          London
        </text>
        <text x="234" y="129" fill="#b8c7c0" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="500">
          Dubai
        </text>
        <text x="128" y="314" fill="#b8c7c0" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="500">
          New York
        </text>
        <text x="488" y="286" fill="#f4f6f3" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="600">
          Singapore
        </text>
        <text x="342" y="250" fill="#c8a866" fontSize="14" fontFamily="Manrope, sans-serif" fontWeight="700">
          Mumbai / GIFT City
        </text>
      </svg>
    </div>
  );
}

export function GovernanceVisual() {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden"
      style={{ backgroundColor: 'var(--surface-subtle)' }}
    >
      <svg
        viewBox="0 0 600 450"
        className="h-full w-full"
        role="img"
        aria-label="Layered concentric framework illustrating wealth governance and asset allocation"
      >
        <rect width="600" height="450" fill="#ecefe9" />

        {[90, 180, 270, 360].map((y) => (
          <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#d5ddd8" strokeWidth="1" />
        ))}
        {[120, 240, 360, 480].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2={450} stroke="#d5ddd8" strokeWidth="1" />
        ))}

        <rect x="88" y="274" width="424" height="86" fill="#0c211a" />
        <rect x="128" y="182" width="344" height="78" fill="#184234" />
        <rect x="176" y="96" width="248" height="72" fill="#0f5a41" />

        <text x="116" y="324" fill="#f4f6f3" fontSize="15" fontFamily="Manrope, sans-serif" fontWeight="600">
          Governance, estate continuity and tax discipline
        </text>
        <text x="156" y="227" fill="#f4f6f3" fontSize="15" fontFamily="Manrope, sans-serif" fontWeight="600">
          Strategic asset allocation and risk controls
        </text>
        <text x="206" y="138" fill="#f4f6f3" fontSize="15" fontFamily="Manrope, sans-serif" fontWeight="600">
          Open-architecture investments
        </text>
      </svg>
    </div>
  );
}
