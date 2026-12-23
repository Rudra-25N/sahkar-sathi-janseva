/** Simple flat drawing: a farmer with a phone beside a cooperative society building. */
export function HeroIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} className="h-auto w-full">
      <rect width="400" height="300" rx="16" className="fill-background" />
      <circle cx="330" cy="62" r="30" className="fill-primary/20" />
      <path d="M0 210 Q100 150 200 200 T400 190 V300 H0 Z" className="fill-primary/15" />
      <path d="M0 240 Q120 205 240 235 T400 228 V300 H0 Z" className="fill-primary/30" />
      {/* Cooperative society building */}
      <path d="M215 120 L285 82 L355 120 Z" className="fill-primary" />
      <rect x="225" y="120" width="120" height="100" className="fill-card stroke-primary" strokeWidth="3" />
      <rect x="245" y="132" width="80" height="16" rx="3" className="fill-primary/25" />
      <rect x="272" y="170" width="26" height="50" className="fill-primary" />
      <rect x="238" y="165" width="22" height="22" className="fill-primary/25" />
      <rect x="310" y="165" width="22" height="22" className="fill-primary/25" />
      {/* Farmer holding a phone */}
      <circle cx="110" cy="118" r="18" className="fill-primary" />
      <path d="M90 112 Q110 86 130 112 Z" className="fill-foreground" />
      <path d="M82 222 V168 Q82 142 110 142 Q138 142 138 168 V222 Z" className="fill-primary" />
      <path d="M134 160 L160 176" className="stroke-primary" strokeWidth="10" strokeLinecap="round" />
      <rect x="154" y="158" width="18" height="30" rx="3" className="fill-foreground" />
      <rect x="92" y="222" width="14" height="40" className="fill-foreground" />
      <rect x="114" y="222" width="14" height="40" className="fill-foreground" />
      {/* Speech bubbles in three languages */}
      <g className="fill-card stroke-primary" strokeWidth="2">
        <rect x="150" y="52" width="44" height="34" rx="8" />
        <rect x="100" y="24" width="44" height="34" rx="8" />
        <rect x="200" y="24" width="44" height="34" rx="8" />
      </g>
      <g className="fill-primary text-[18px] font-bold" textAnchor="middle" aria-hidden="true">
        <text x="122" y="47">અ</text>
        <text x="172" y="75">अ</text>
        <text x="222" y="47">A</text>
      </g>
      {/* Crops */}
      <g className="stroke-primary" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M30 272 V248 M30 256 Q20 250 18 240 M30 256 Q40 250 42 240" />
        <path d="M200 280 V256 M200 264 Q190 258 188 248 M200 264 Q210 258 212 248" />
        <path d="M360 274 V250 M360 258 Q350 252 348 242 M360 258 Q370 252 372 242" />
      </g>
    </svg>
  );
}
