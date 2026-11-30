/* Small engraved drawings used inside sentences, plus shared text helpers. */
import React from "react";

const ink = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Doodle({ k }: { k: string }) {
  const body: Record<string, React.ReactNode> = {
    leaf: <>
      <path d="M8,52 C10,30 26,12 56,8 C54,36 36,52 8,52 Z" {...ink} fill="#a9e6b0" />
      <path d="M8,52 C24,38 38,24 56,8 M20,40 L22,30 M28,33 L32,22 M36,26 L42,16 M18,44 L28,44 M26,37 L38,36 M34,30 L46,28" {...ink} strokeWidth={1.1} />
    </>,
    mortar: <>
      <path d="M8,30 L56,30 C56,46 44,56 32,56 C20,56 8,46 8,30 Z" {...ink} fill="#f6c59b" />
      <path d="M38,32 L54,6 C56,4 60,6 58,9 L44,33" {...ink} fill="#fcfbf7" />
      <path d="M14,38 L50,38 M18,46 L46,46" {...ink} strokeWidth={1} />
    </>,
    flask: <>
      <path d="M24,6 L40,6 M27,6 L27,24 L10,52 C8,56 10,58 14,58 L50,58 C54,58 56,56 54,52 L37,24 L37,6" {...ink} fill="#9fdcf0" />
      <path d="M16,44 L48,44" {...ink} strokeWidth={1} />
      <circle cx="26" cy="50" r="2" {...ink} /><circle cx="36" cy="47" r="1.5" {...ink} />
    </>,
    paper: <>
      <path d="M12,6 L42,6 L52,16 L52,58 L12,58 Z" {...ink} fill="#fcfbf7" />
      <path d="M42,6 L42,16 L52,16 M18,24 L46,24 M18,31 L46,31 M18,38 L40,38 M18,45 L46,45" {...ink} strokeWidth={1.1} />
    </>,
  };
  return <svg className="doodle" viewBox="0 0 64 64" aria-hidden>{body[k]}</svg>;
}

/** Splits a sentence into words that light up as you scroll. [leaf] etc become drawings. */
export function FillText({ text, as: Tag = "p", className = "" }: { text: string; as?: any; className?: string }) {
  const tokens = text.split(/\s+/);
  return (
    <Tag className={`fill ${className}`} data-fill>
      {tokens.map((t, i) => {
        const m = t.match(/^\[(\w+)\](.*)$/);
        if (m) return <span key={i} className="w ico"><Doodle k={m[1]} />{m[2]} </span>;
        return <span key={i} className="w">{t} </span>;
      })}
    </Tag>
  );
}

/** A single loose leaf, for the drifting leaves in the hero. */
export function LooseLeaf({ hue = "#a9e6b0" }: { hue?: string }) {
  return (
    <svg viewBox="0 0 120 70" className="loose" aria-hidden>
      <path d="M4,36 C24,6 70,-2 116,30 C78,64 30,66 4,36 Z" fill={hue} stroke="#2b3420" strokeWidth="1.4" />
      <path d="M4,36 C40,30 80,30 116,30" fill="none" stroke="#2b3420" strokeWidth="1.1" />
      <path d="M30,34 C34,24 40,18 46,14 M30,34 C34,44 40,50 48,54 M52,32 C56,22 62,16 70,12 M52,32 C58,42 64,48 72,52 M74,31 C78,24 84,20 90,18 M74,31 C80,38 86,42 92,44" fill="none" stroke="#2b3420" strokeWidth="0.8" />
    </svg>
  );
}

/** Drawn arrows. Text arrows (→ ↗) turn into emoji on iPhones, so every arrow on the site is this SVG. */
type Dir = "right" | "up-right" | "left" | "down" | "up";
const ROT: Record<Dir, number> = { right: 0, "up-right": -45, left: 180, down: 90, up: -90 };
export function ArrowSvg({ d = "right", className = "" }: { d?: Dir; className?: string }) {
  return (
    <svg className={`ar-svg ${className}`} viewBox="0 0 24 24" aria-hidden focusable="false" style={{ transform: `rotate(${ROT[d]}deg)` }}>
      <path d="M4.5 12h14.5M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  );
}
/** An arrow in its round badge (the <i> inside buttons and cards). */
export function Arrow({ d = "right" }: { d?: Dir }) { return <i aria-hidden className="ico-ar"><ArrowSvg d={d} /></i>; }
