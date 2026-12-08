// TruthLens AI logo: shield (trust) + checkmark (verification) + radar ring (AI scanning)
export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tl-grad" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <path
        d="M32 4 8 13v17c0 14.5 9.9 25.6 24 30 14.1-4.4 24-15.5 24-30V13L32 4Z"
        fill="#111B2E"
        stroke="url(#tl-grad)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="30" r="14" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="3 4" opacity=".7" />
      <path d="m23 31 6.5 6.5L42 24" stroke="#22C55E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
