/* Engraving-style botanical plates, drawn in code so they stay sharp and light.
   Each specimen `kind` gets its own leaf arrangement, flowers and fruit. */
import React from "react";

/** Round every number in an SVG attribute, so server and browser maths agree (no hydration warning). */
const rd = (s: string) => s.replace(/-?\d*\.\d+(?:e-?\d+)?/g, (m) => String(Math.round(+m * 100) / 100));

type Kind = "nauclea" | "baphia" | "garcinia" | "buchholzia" | "moringa" | "picralima" | "sprig";

function rng(seed: number) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
const deg = (r: number) => (r * 180) / Math.PI;

/** A single leaf, pointing along +x from (0,0). */
function Leaf({ x, y, a, L, W, shape = "elliptic", veins = 7, k }: { x: number; y: number; a: number; L: number; W: number; shape?: string; veins?: number; k: string }) {
  const b = shape === "ovate" ? 0.22 : shape === "oblong" ? 0.4 : shape === "lance" ? 0.35 : 0.32; // where it is widest
  const tip = shape === "lance" || shape === "acuminate" ? L * 1.12 : L;
  const up = `M0,0 C${L * b * 0.6},${-W * 1.05} ${L * (b + 0.35)},${-W * 0.95} ${tip},0`;
  const lo = `C${L * (b + 0.35)},${W * 0.95} ${L * b * 0.6},${W * 1.05} 0,0`;
  const lower = `M0,0 L${tip},0 ${lo}Z`;
  const vs: string[] = [];
  for (let i = 1; i <= veins; i++) {
    const t = i / (veins + 1);
    const w = Math.sin(Math.PI * Math.min(1, t * 1.05)) * W * 0.78;
    const x0 = L * t * 0.95, x1 = x0 + L * 0.16;
    vs.push(`M${x0},0 Q${x0 + L * 0.06},${-w * 0.55} ${x1},${-w}`);
    vs.push(`M${x0},0 Q${x0 + L * 0.06},${w * 0.55} ${x1},${w}`);
  }
  return (
    <g transform={rd(`translate(${x} ${y}) rotate(${deg(a)})`)}>
      <path className="bt-fill" d={rd(`${up} ${lo}Z`)} />
      <path d={rd(lower)} fill="url(#bt-hatch)" opacity={0.55} />
      <path className="bt-ink" d={rd(`${up} ${lo}`)} pathLength={1} />
      <path className="bt-ink thin" d={rd(`M${-L * 0.08},0 L${tip * 0.97},0`)} pathLength={1} />
      <path className="bt-ink hair" d={rd(vs.join(" "))} />
      <title>{k}</title>
    </g>
  );
}

function Fruit({ x, y, rx, ry, a = 0, seeds = false }: { x: number; y: number; rx: number; ry: number; a?: number; seeds?: boolean }) {
  return (
    <g transform={rd(`translate(${x} ${y}) rotate(${a})`)}>
      <ellipse className="bt-fruit" rx={rx} ry={ry} />
      <ellipse rx={rx} ry={ry} fill="url(#bt-dots)" opacity={0.7} />
      <path className="bt-ink" d={rd(`M${-rx},0 A${rx},${ry} 0 1,0 ${rx},0 A${rx},${ry} 0 1,0 ${-rx},0`)} pathLength={1} />
      <path className="bt-ink hair" d={rd(`M${-rx * 0.55},${-ry * 0.45} Q${-rx * 0.2},${-ry * 0.8} ${rx * 0.2},${-ry * 0.7}`)} />
      {seeds && <ellipse className="bt-ink hair" rx={rx * 0.45} ry={ry * 0.35} cx={rx * 0.1} cy={ry * 0.15} />}
    </g>
  );
}

/** Spherical pin-cushion flower head of Nauclea. */
function PinHead({ x, y, r, n = 46 }: { x: number; y: number; r: number; n?: number; R?: () => number }) {
  const R = rng(Math.round(Math.abs(x) * 31 + Math.abs(y) * 17 + n) + 1); // own seed from its position: same on server and browser
  const pins: string[] = []; const dots: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R() * 0.1;
    const l = r * (1.25 + R() * 0.25);
    const x1 = Math.cos(a) * r * 0.85, y1 = Math.sin(a) * r * 0.85, x2 = Math.cos(a) * l, y2 = Math.sin(a) * l;
    pins.push(`M${x1},${y1} L${x2},${y2}`);
    dots.push(<circle key={i} cx={Math.round(x2 * 100) / 100} cy={Math.round(y2 * 100) / 100} r={1.8} className="bt-dot" />);
  }
  return (
    <g transform={rd(`translate(${x} ${y})`)}>
      <circle r={r} className="bt-fruit" />
      <circle r={r} fill="url(#bt-dots)" />
      <path className="bt-ink hair" d={rd(pins.join(" "))} />
      {dots}
      <circle r={r} className="bt-ink" pathLength={1} />
    </g>
  );
}

function Flower({ x, y, s = 1, petals = 5 }: { x: number; y: number; s?: number; petals?: number; R?: () => number }) {
  const rot = rng(Math.round(Math.abs(x) * 31 + Math.abs(y) * 17) + 1)() * 360;
  return (
    <g transform={rd(`translate(${x} ${y}) rotate(${rot}) scale(${s})`)}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse key={i} className="bt-petal" cx={0} cy={-6} rx={3.6} ry={6.5} transform={rd(`rotate(${(i * 360) / petals})`)} />
      ))}
      <circle r={2.4} className="bt-dot" />
    </g>
  );
}

/** points and tangents along a cubic bezier */
function bez(p: number[][], t: number) {
  const m = 1 - t;
  const x = m * m * m * p[0][0] + 3 * m * m * t * p[1][0] + 3 * m * t * t * p[2][0] + t * t * t * p[3][0];
  const y = m * m * m * p[0][1] + 3 * m * m * t * p[1][1] + 3 * m * t * t * p[2][1] + t * t * t * p[3][1];
  const dx = 3 * m * m * (p[1][0] - p[0][0]) + 6 * m * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
  const dy = 3 * m * m * (p[1][1] - p[0][1]) + 6 * m * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
  return { x, y, a: Math.atan2(dy, dx) };
}
const bpath = (p: number[][]) => `M${p[0]} C${p[1]} ${p[2]} ${p[3]}`;

export default function Botanical({ kind, seed = 7, wash = "#d6ec8f", className = "", label }: { kind: Kind; seed?: number; wash?: string; className?: string; label?: string }) {
  const R = rng(seed * 9301 + kind.length * 49297);
  const id = `${kind}${seed}`;
  const stem = [[205, 505], [190, 380], [240, 220], [212, 70]];
  const parts: React.ReactNode[] = [];
  const stems: string[] = [bpath(stem)];

  const leafAt = (t: number, side: 1 | -1, L: number, W: number, shape: string, spread = 0.95, veins = 7) => {
    const p = bez(stem, t);
    const a = p.a + side * (Math.PI / 2 - spread * 0.5) + (R() - 0.5) * 0.25 - Math.PI * 0; // relative to stem
    const ang = side === 1 ? p.a + (Math.PI / 2) * spread : p.a - (Math.PI / 2) * spread;
    const px = p.x + Math.cos(ang) * 10, py = p.y + Math.sin(ang) * 10;
    stems.push(`M${p.x},${p.y} L${px},${py}`);
    parts.push(<Leaf key={`l${parts.length}`} k={kind} x={px} y={py} a={ang - (side === 1 ? 0.35 : -0.35) + a * 0} L={L} W={W} shape={shape} veins={veins} />);
    return { x: px, y: py, a: ang };
  };

  if (kind === "nauclea" || kind === "garcinia" || kind === "picralima") {
    const pairs = kind === "nauclea" ? [0.22, 0.42, 0.62] : [0.2, 0.4, 0.6, 0.78];
    pairs.forEach((t, i) => {
      const L = (kind === "nauclea" ? 140 : 120) - i * 14, W = kind === "nauclea" ? 40 - i * 3 : 26 - i * 2;
      leafAt(t, 1, L, W, kind === "nauclea" ? "ovate" : "elliptic", 0.85, kind === "nauclea" ? 8 : 10);
      leafAt(t + 0.02, -1, L * 0.95, W, kind === "nauclea" ? "ovate" : "acuminate", 0.85, kind === "nauclea" ? 8 : 10);
    });
    const top = bez(stem, 1);
    if (kind === "nauclea") {
      parts.push(<PinHead key="ph" x={top.x} y={top.y - 18} r={34} R={rng(Math.floor(R() * 1e9) + 1)} />);
      stems.push(`M${bez(stem, 0.52).x},${bez(stem, 0.52).y} Q300,300 318,250`);
      parts.push(<Fruit key="nf" x={318} y={236} rx={26} ry={24} />);
    }
    if (kind === "garcinia") {
      parts.push(<Fruit key="g1" x={300} y={140} rx={34} ry={30} a={-10} />);
      stems.push(`M${bez(stem, 0.86).x},${bez(stem, 0.86).y} Q280,120 292,112`);
      parts.push(<Fruit key="g2" x={112} y={468} rx={30} ry={20} a={12} seeds />);
      parts.push(<Fruit key="g3" x={300} y={478} rx={22} ry={14} a={-18} seeds />);
    }
    if (kind === "picralima") {
      const p = bez(stem, 0.9);
      stems.push(`M${p.x},${p.y} Q250,120 262,150`, `M${p.x},${p.y} Q170,110 160,150`);
      parts.push(<Fruit key="p1" x={268} y={196} rx={30} ry={48} a={-14} />);
      parts.push(<Fruit key="p2" x={154} y={196} rx={28} ry={45} a={16} />);
      for (let i = 0; i < 5; i++) parts.push(<Flower key={`pf${i}`} x={205 + (R() - 0.5) * 50} y={62 + R() * 20} s={1.1} R={rng(Math.floor(R() * 1e9) + 1)} />);
    }
  }

  if (kind === "baphia" || kind === "buchholzia") {
    const ts = kind === "baphia" ? [0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88] : [0.2, 0.36, 0.52, 0.68, 0.84];
    ts.forEach((t, i) => {
      const side = (i % 2 ? 1 : -1) as 1 | -1;
      const L = kind === "baphia" ? 108 - i * 6 : 150 - i * 12, W = kind === "baphia" ? 26 - i : 30 - i * 2;
      const lf = leafAt(t, side, L, W, kind === "baphia" ? "acuminate" : "oblong", 0.8, kind === "baphia" ? 7 : 9);
      if (kind === "baphia" && i % 2 === 0) {
        for (let f = 0; f < 3; f++) parts.push(<Flower key={`bf${i}${f}`} x={lf.x - side * (8 + f * 7)} y={lf.y - 10 - f * 9} s={1 + R() * 0.3} R={rng(Math.floor(R() * 1e9) + 1)} />);
      }
    });
    if (kind === "baphia") for (let f = 0; f < 6; f++) parts.push(<Flower key={`bt${f}`} x={212 + (R() - 0.5) * 40} y={60 + R() * 30} s={1.2} R={rng(Math.floor(R() * 1e9) + 1)} />);
    if (kind === "buchholzia") {
      const p = bez(stem, 0.94);
      [[-40, 40], [0, 58], [38, 36]].forEach(([dx, dy], i) => {
        stems.push(`M${p.x},${p.y} Q${p.x + dx * 0.5},${p.y + 4} ${p.x + dx},${p.y + dy - 20}`);
        parts.push(<Fruit key={`bc${i}`} x={p.x + dx} y={p.y + dy} rx={22} ry={22} />);
      });
    }
  }

  if (kind === "moringa" || kind === "sprig") {
    const pinnae = kind === "moringa" ? [0.18, 0.32, 0.46, 0.6, 0.74] : [0.3, 0.5, 0.7];
    pinnae.forEach((t, i) => {
      const side = (i % 2 ? 1 : -1) as 1 | -1;
      const p = bez(stem, t);
      const ang = p.a + side * (Math.PI / 2) * 0.7;
      const len = 120 - i * 10;
      const ex = p.x + Math.cos(ang) * len, ey = p.y + Math.sin(ang) * len;
      stems.push(`M${p.x},${p.y} Q${(p.x + ex) / 2},${(p.y + ey) / 2 - 14} ${ex},${ey}`);
      for (let j = 1; j <= 6; j++) {
        const q = j / 7;
        const lx = p.x + (ex - p.x) * q, ly = p.y + (ey - p.y) * q - Math.sin(q * Math.PI) * 7;
        parts.push(<Leaf key={`m${i}${j}a`} k={kind} x={lx} y={ly} a={ang - 1.1} L={20} W={8} shape="elliptic" veins={0} />);
        parts.push(<Leaf key={`m${i}${j}b`} k={kind} x={lx} y={ly} a={ang + 1.1} L={20} W={8} shape="elliptic" veins={0} />);
      }
      parts.push(<Leaf key={`m${i}t`} k={kind} x={ex} y={ey} a={ang} L={22} W={9} shape="elliptic" veins={0} />);
    });
    if (kind === "moringa") {
      const p = bez(stem, 0.84);
      [[-70, 10], [-40, 0]].forEach(([dx], i) => {
        const d = `M${p.x},${p.y} C${p.x + dx * 0.4},${p.y + 40} ${p.x + dx},${p.y + 120} ${p.x + dx - 10},${p.y + 260 - i * 30}`;
        parts.push(<g key={`pod${i}`}><path className="bt-pod" d={rd(d)} /><path className="bt-ink" d={rd(d)} pathLength={1} /></g>);
      });
      for (let f = 0; f < 5; f++) parts.push(<Flower key={`mf${f}`} x={230 + (R() - 0.5) * 40} y={66 + R() * 24} s={1} R={rng(Math.floor(R() * 1e9) + 1)} />);
    }
  }

  // roots and soil
  const roots = [`M205,505 Q190,520 170,516`, `M205,505 Q222,522 246,518`, `M205,505 Q205,522 200,530`];

  return (
    <svg className={`bt ${className}`} viewBox="0 0 420 540" role="img" aria-label={label || `Botanical drawing of ${kind}`}>
      <defs>
        <pattern id="bt-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="5" className="bt-hatchline" />
        </pattern>
        <pattern id="bt-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.7" className="bt-stip" />
          <circle cx="4.5" cy="4" r="0.5" className="bt-stip" />
        </pattern>
        <filter id={`bt-wash-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale="40" />
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id={`bt-grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed + 3} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.1" result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#bt-grain-${id})`}>
        <ellipse cx="210" cy="280" rx="170" ry="220" fill={wash} filter={`url(#bt-wash-${id})`} className="bt-wash" />
      </g>
      <g className="bt-draw">
        <path className="bt-ink hair" d={rd(roots.join(" "))} />
        <path className="bt-ink hair" d="M120,506 L300,506 M150,512 L262,512" opacity={0.5} />
        <path className="bt-stem" d={rd(stems.join(" "))} pathLength={1} />
        {parts}
      </g>
    </svg>
  );
}
