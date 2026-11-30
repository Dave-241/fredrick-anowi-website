"use client";
/* A grainy, stippled landscape painted on a canvas (after readily.ai's illustrations):
   sky, clouds, hills, oil palms and a river, with dithered edges. */
import { useEffect, useRef } from "react";

type Scene = "valley" | "meadow";

export default function Landscape({ scene = "valley", className = "" }: { scene?: Scene; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const paint = () => {
      const W = Math.min(1400, Math.round(cv.clientWidth)), H = Math.round((W * cv.clientHeight) / Math.max(1, cv.clientWidth));
      if (!W || !H) return;
      cv.width = W; cv.height = H;
      const o = document.createElement("canvas"); o.width = W; o.height = H;
      const g = o.getContext("2d")!;
      let s = 7;
      const R = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      // sky
      g.fillStyle = "#5fd0f0"; g.fillRect(0, 0, W, H);
      // clouds
      g.fillStyle = "#fbfbf6";
      for (let i = 0; i < 7; i++) {
        const cx = R() * W, cy = H * (0.08 + R() * 0.25), r = W * (0.05 + R() * 0.06);
        for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(cx + (j - 3) * r * 0.55, cy + Math.sin(j * 1.7) * r * 0.25, r * (0.6 + R() * 0.5), 0, 7); g.fill(); }
      }
      const ridge = (base: number, amp: number, col: string, f = 1) => {
        g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
        for (let x = 0; x <= W; x += 6) {
          const y = H * base - Math.sin(x / W * Math.PI * 1.3 * f + base * 9) * H * amp - Math.sin(x / W * 11 * f + base) * H * amp * 0.18;
          g.lineTo(x, y);
        }
        g.lineTo(W, H); g.fill();
      };
      ridge(0.55, 0.16, "#2f5a2a", 1.1);
      ridge(0.62, 0.12, "#1c2b19", 0.8);
      if (scene === "valley") {
        // river
        g.fillStyle = "#4cc3ee"; g.beginPath(); g.moveTo(W * 0.42, H * 0.7);
        g.bezierCurveTo(W * 0.5, H * 0.78, W * 0.3, H * 0.86, W * 0.45, H); g.lineTo(W * 0.75, H);
        g.bezierCurveTo(W * 0.52, H * 0.86, W * 0.62, H * 0.78, W * 0.5, H * 0.7); g.fill();
      }
      ridge(0.8, 0.07, "#52d65e", 1.6);
      // orange flecks in the meadow
      for (let i = 0; i < 260; i++) { g.fillStyle = R() > 0.5 ? "#e9a23b" : "#c7e85a"; g.fillRect(R() * W, H * (0.8 + R() * 0.2), 3, 2); }
      // oil palms
      const palm = (x: number, base: number, h: number) => {
        g.strokeStyle = "#141c12"; g.lineWidth = Math.max(3, h * 0.05); g.lineCap = "round";
        const tx = x + h * 0.12, ty = base - h;
        g.beginPath(); g.moveTo(x, base); g.quadraticCurveTo(x - h * 0.05, base - h * 0.5, tx, ty); g.stroke();
        g.fillStyle = "#141c12";
        for (let k = 0; k < 9; k++) {
          const a = -Math.PI + (k / 8) * Math.PI + (R() - 0.5) * 0.3, l = h * (0.45 + R() * 0.2);
          g.lineWidth = Math.max(2, h * 0.025);
          g.beginPath(); g.moveTo(tx, ty);
          g.quadraticCurveTo(tx + Math.cos(a) * l * 0.6, ty + Math.sin(a) * l * 0.6 - l * 0.25, tx + Math.cos(a) * l, ty + Math.sin(a) * l * 0.6 + l * 0.15);
          g.stroke();
        }
      };
      const palms = scene === "valley" ? [[0.08, 0.86, 0.36], [0.17, 0.83, 0.28], [0.86, 0.85, 0.4], [0.93, 0.88, 0.3], [0.7, 0.78, 0.18]] : [[0.12, 0.9, 0.3], [0.8, 0.88, 0.34]];
      palms.forEach(([x, b, h]) => palm(W * x, H * b, H * h));

      // dither: resample with random offsets so every edge breaks into grain
      const src = g.getImageData(0, 0, W, H).data;
      const ctx = cv.getContext("2d")!;
      const out = ctx.createImageData(W, H), d = out.data;
      const r = Math.max(3, Math.round(W / 220));
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const sx = Math.min(W - 1, Math.max(0, x + ((Math.random() * 2 - 1) * r) | 0));
        const sy = Math.min(H - 1, Math.max(0, y + ((Math.random() * 2 - 1) * r) | 0));
        const si = (sy * W + sx) * 4, di = (y * W + x) * 4;
        const n = (Math.random() - 0.5) * 34;
        d[di] = src[si] + n; d[di + 1] = src[si + 1] + n; d[di + 2] = src[si + 2] + n; d[di + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
    };
    paint();
    let t: any; const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(paint, 200); });
    ro.observe(cv);
    return () => ro.disconnect();
  }, [scene]);
  return <canvas ref={ref} className={`land ${className}`} aria-hidden />;
}
