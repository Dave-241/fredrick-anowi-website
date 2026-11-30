/* The seal: his initials inside a ring of text, with a leaf through the A. */
export function Seal({ size = 46, ink = "currentColor", leaf = "#7fb069", ring = true }: { size?: number; ink?: string; leaf?: string; ring?: boolean }) {
  const id = `sealpath${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="seal">
      <defs>
        <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="none" stroke={ink} strokeWidth="1.6" />
      {ring && (
        <text fontSize="9.4" letterSpacing="2.2" fill={ink} className="seal-ring">
          <textPath href={`#${id}`}>PHARMACOGNOSY · TRADITIONAL MEDICINE · </textPath>
        </text>
      )}
      <circle cx="50" cy="50" r="28" fill="none" stroke={ink} strokeWidth="0.8" />
      <path d="M33,66 C40,52 52,40 70,32 C64,48 52,60 33,66 Z" fill={leaf} stroke={ink} strokeWidth="1.1" />
      <path d="M33,66 C45,55 56,44 70,32" fill="none" stroke={ink} strokeWidth="0.8" />
      <text x="50" y="58" textAnchor="middle" fontSize="22" fill={ink} className="seal-ini">FA</text>
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? " light" : ""}`}>
      <Seal size={44} />
      <span className="logo-t">
        <b>Anowi</b>
        <small>Prof. Sir F. C.</small>
      </span>
    </span>
  );
}
