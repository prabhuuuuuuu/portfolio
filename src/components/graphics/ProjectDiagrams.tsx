export function ProjectDiagram({ title }: { title: string }) {
  const key = title.toLowerCase();

  if (key.includes("waste")) {
    return (
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
        <rect x="6" y="8" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
        <rect x="44" y="28" width="28" height="22" rx="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M34 19H46V28" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="20" cy="19" r="3.5" fill="currentColor" opacity="0.55" />
        <circle cx="58" cy="39" r="3.5" fill="currentColor" />
      </svg>
    );
  }

  if (key.includes("fatigue")) {
    return (
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
        <path d="M12 29C20 17 31 14 39 14C47 14 58 17 66 29C58 41 47 44 39 44C31 44 20 41 12 29Z" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="39" cy="29" r="7" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="39" cy="29" r="2.5" fill="currentColor" />
        <path d="M8 14V8H14M64 8H70V14M70 44V50H64M14 50H8V44" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      </svg>
    );
  }

  if (key.includes("drywall") || key.includes("vlm")) {
    return (
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
        <rect x="10" y="9" width="58" height="40" rx="4" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
        <path d="M22 36L32 20L45 27L54 16L60 35L42 42L22 36Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="32" cy="20" r="2.2" fill="currentColor" />
        <circle cx="54" cy="16" r="2.2" fill="currentColor" />
        <circle cx="42" cy="42" r="2.2" fill="currentColor" />
      </svg>
    );
  }

  if (key.includes("fleet")) {
    return (
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
        <path d="M8 42L20 34L32 37L44 17L55 31L70 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="44" cy="17" r="4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.4" />
        <line x1="8" y1="48" x2="70" y2="48" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      </svg>
    );
  }

  if (key.includes("beatnet")) {
    return (
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
        {[12, 20, 28, 36, 44, 52, 60, 68].map((x, idx) => {
          const h = [14, 28, 20, 38, 30, 42, 22, 16][idx];
          const y = (58 - h) / 2;
          return <rect key={x} x={x - 2} y={y} width="4" height={h} rx="2" fill="currentColor" opacity={0.35 + (idx % 3) * 0.25} />;
        })}
      </svg>
    );
  }

  if (key.includes("newsroom")) {
    return (
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
        <circle cx="39" cy="29" r="5" fill="currentColor" />
        {[
          [16, 15],
          [62, 15],
          [16, 43],
          [62, 43],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <line x1="39" y1="29" x2={cx} y2={cy} stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
            <circle cx={cx} cy={cy} r="4" stroke="currentColor" strokeWidth="1.4" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg width="78" height="58" viewBox="0 0 78 58" fill="none" aria-hidden>
      <circle cx="24" cy="29" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="54" cy="29" r="10" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
      <path d="M34 29H44" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="29" r="2.5" fill="currentColor" />
      <circle cx="54" cy="29" r="2.5" fill="currentColor" />
    </svg>
  );
}
