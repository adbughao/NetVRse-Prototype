import { character } from '../content/cast';
export function Portrait({
  speaker,
  emotion = 'neutral',
  size = 100,
}: {
  speaker: string;
  emotion?: string;
  size?: number;
}) {
  const c = character(speaker),
    pip = c.name === 'Pip',
    shade = c.name === 'Shade',
    sad = /sad|concern|tired|confus|serious|frustr|alarm/.test(emotion),
    happy = /cheer|happy|excited|reliev|proud/.test(emotion);
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`${c.name}, ${emotion}`}>
      <defs>
        <linearGradient id={`bg-${c.name}`} x2="1" y2="1">
          <stop stopColor={c.color} stopOpacity=".3" />
          <stop offset="1" stopColor="#132f39" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="16" fill={`url(#bg-${c.name})`} />
      <circle cx="60" cy="53" r="42" fill="none" stroke={c.color} opacity=".3" />
      <path d="M19 120V99L40 83H80L103 99V120" fill={c.color} />
      <path d="M49 80V93L60 100L72 92V79" fill={c.skin} />
      <path d="M35 41L46 26L74 26L87 41L84 74L71 88H51L36 72Z" fill={c.skin} />
      <path d="M32 49L34 29L50 18L77 23L91 39L84 55L78 36L43 40L38 56Z" fill={c.hair} />
      {pip && (
        <>
          <path d="M31 35Q58 23 88 36L87 46H32Z" fill="#e0b07b" />
          <rect x="36" y="34" width="20" height="15" rx="5" fill="#173a43" stroke="#f3cf86" strokeWidth="3" />
          <rect x="65" y="34" width="20" height="15" rx="5" fill="#173a43" stroke="#f3cf86" strokeWidth="3" />
          <path d="M56 41H65" stroke="#f3cf86" strokeWidth="3" />
        </>
      )}
      {shade ? (
        <>
          <path d="M34 44L62 38L84 44L81 71L64 78L40 70Z" fill="#202534" />
          <path d="M43 56L55 59M68 58L79 54" stroke="#b7abff" strokeWidth="3" />
          <path d="M60 36L55 55L64 65L59 83" stroke="#9e86c8" strokeWidth="2" />
        </>
      ) : (
        <>
          <path d={sad ? 'M44 56L53 58M68 58L77 55' : 'M44 55H53M68 55H77'} stroke={c.hair} strokeWidth="2" />
          <ellipse cx="49" cy="62" rx="2.5" ry={happy ? 1.3 : 3} fill="#20313a" />
          <ellipse cx="73" cy="62" rx="2.5" ry={happy ? 1.3 : 3} fill="#20313a" />
          <path
            d={sad ? 'M53 78Q61 73 69 77' : happy ? 'M52 74Q61 85 71 74' : 'M55 77H67'}
            fill="none"
            stroke="#704a43"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      <path d="M34 94L49 115H73L86 94" fill="#183541" opacity=".5" />
      <path d="M34 90L45 120" stroke="#d8c5a0" strokeWidth={pip ? 9 : 3} />
      <rect x="76" y="101" width="18" height="11" rx="2" fill="#f4e9ce" />
      <text x="85" y="109" textAnchor="middle" fontSize="7" fill="#24434a" fontFamily="monospace">
        {c.symbol}
      </text>
    </svg>
  );
}
