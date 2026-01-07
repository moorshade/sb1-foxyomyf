export default function TeddyBear() {
  return (
    <div className="fixed bottom-12 left-12 z-10 animate-gentle-sway">
      <svg width="100" height="120" viewBox="0 0 100 120" className="filter drop-shadow-lg">
        <defs>
          <radialGradient id="bearGradient">
            <stop offset="0%" stopColor="#c9b5a0" />
            <stop offset="100%" stopColor="#a89684" />
          </radialGradient>
        </defs>

        <ellipse cx="30" cy="25" rx="12" ry="13" fill="url(#bearGradient)" />
        <ellipse cx="70" cy="25" rx="12" ry="13" fill="url(#bearGradient)" />

        <ellipse cx="50" cy="50" rx="28" ry="30" fill="url(#bearGradient)" />

        <ellipse cx="50" cy="95" rx="22" ry="28" fill="url(#bearGradient)" />

        <ellipse cx="28" cy="85" rx="10" ry="14" fill="url(#bearGradient)" />
        <ellipse cx="72" cy="85" rx="10" ry="14" fill="url(#bearGradient)" />

        <ellipse cx="50" cy="55" rx="14" ry="12" fill="#d4c4b0" />

        <circle cx="44" cy="48" r="3" fill="#4a4a4a" opacity="0.8" />
        <circle cx="56" cy="48" r="3" fill="#4a4a4a" opacity="0.8" />

        <ellipse cx="50" cy="58" rx="2" ry="3" fill="#6a5a4a" opacity="0.7" />
        <path
          d="M 50 58 Q 47 62 44 61"
          stroke="#6a5a4a"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
          strokeLinecap="round"
        />
        <path
          d="M 50 58 Q 53 62 56 61"
          stroke="#6a5a4a"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
          strokeLinecap="round"
        />

        <ellipse cx="38" cy="52" r="3" fill="#d9c5b0" opacity="0.5" />
        <ellipse cx="62" cy="52" r="3" fill="#d9c5b0" opacity="0.5" />
      </svg>
    </div>
  );
}
