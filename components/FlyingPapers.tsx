"use client";
/* Papers that fly across the screen as you scroll (after readily.ai), then settle into one stack.
   Each sheet is a real paper of his, printed on a canvas texture and bent in a shader. */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FLY_WORDS, METRICS } from "@/lib/content";

const VERT = /* glsl */ `
  uniform float uTime; uniform float uBend; uniform float uPhase; uniform float uCurl;
  varying vec2 vUv; varying vec3 vN; varying float vShade;
  float f(vec2 p){
    float a = sin(p.x*2.2 + uTime*1.7 + uPhase)*0.16*uBend;
    float b = sin(p.y*2.6 + uTime*1.3 + uPhase*1.7)*0.10*uBend;
    float c = pow(max(0.0, p.x+p.y-0.6), 2.0)*uCurl;               // a lifted corner
    return a + b + c;
  }
  void main(){
    vUv = uv;
    vec3 p = position;
    p.z += f(p.xy);
    float e = 0.01;
    vec3 dx = vec3(e, 0.0, f(p.xy+vec2(e,0.0)) - f(p.xy));
    vec3 dy = vec3(0.0, e, f(p.xy+vec2(0.0,e)) - f(p.xy));
    vN = normalize(normalMatrix * normalize(cross(dx, dy)));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const FRAG = /* glsl */ `
  uniform sampler2D uTex; uniform vec3 uLight;
  varying vec2 vUv; varying vec3 vN;
  void main(){
    vec3 n = normalize(vN);
    if(!gl_FrontFacing) n = -n;
    float d = max(dot(n, normalize(uLight)), 0.0);
    float l = 0.68 + 0.36*d;
    vec4 t = texture2D(uTex, gl_FrontFacing ? vUv : vec2(1.0-vUv.x, vUv.y));
    vec3 col = gl_FrontFacing ? t.rgb : mix(vec3(0.97,0.96,0.93), t.rgb, 0.08);
    gl_FragColor = vec4(col*l, 1.0);
  }`;

function paperTexture(seed: number) {
  const c = document.createElement("canvas");
  c.width = 384; c.height = 504;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fcfbf7"; g.fillRect(0, 0, c.width, c.height);
  let r = seed * 97 + 13;
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const max = c.width - 64;
  g.fillStyle = "#e4e5dc"; g.fillRect(32, 40, max * 0.55, 12); g.fillRect(32, 60, max * 0.35, 12);
  let y = 100;
  g.fillStyle = "#ecece4";
  for (let i = 0; y < c.height - 44; i++) {
    const w = i % 7 === 6 ? max * (0.3 + rand() * 0.4) : max * (0.86 + rand() * 0.14);
    g.fillRect(32, y, w, 5); y += i % 7 === 6 ? 24 : 13;
  }
  return c;
}

export default function FlyingPapers() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    let alive = true, raf = 0, visible = false, prog = 0;
    const el = sec.current!, canvas = cv.current!;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      prog = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      setP(prog);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      if (!alive) return;
      const phone = innerWidth < 760;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      cam.position.set(0, 0, 10);
      const N = phone ? 5 : 7;
      const geo = new THREE.PlaneGeometry(1, 1.31, 22, 26);
      type P = { m: any; mat: any; up: number; band: number; z: number; speed: number; u: number; k: number; s: number; rx: number; ry: number; rz: number; sx: number; sy: number; sr: number };
      const papers: P[] = Array.from({ length: N }, (_, i) => {
        const tex = new THREE.CanvasTexture(paperTexture(i + 3));
        tex.anisotropy = 4; tex.colorSpace = THREE.SRGBColorSpace;
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, depthTest: false, depthWrite: false,
          uniforms: { uTime: { value: 0 }, uBend: { value: 1 }, uPhase: { value: i * 1.7 }, uCurl: { value: 0.4 + (i % 3) * 0.25 }, uTex: { value: tex }, uLight: { value: new THREE.Vector3(-0.4, 0.6, 1) } },
        });
        const m = new THREE.Mesh(geo, mat);
        scene.add(m);
        return {
          m, mat,
          up: i % 2 ? 1 : -1, band: 0.5 + ((i * 0.37) % 1) * 0.4,          // keep clear of the words in the middle
          z: -2 + ((i * 0.53) % 1) * 3, speed: 0.035 + ((i * 0.29) % 1) * 0.03, u: (i / N + (i % 2) * 0.07) % 1, k: 0,
          s: (phone ? 0.85 : 1) + ((i * 0.43) % 1) * 0.3, rx: (i % 5) * 0.4, ry: (i % 3) * 0.7, rz: (i % 4) * 0.5,
          sx: ((i % 3) - 1) * 0.04, sy: (phone ? -1.35 : -1.25) + i * 0.025, sr: (((i * 0.71) % 1) - 0.5) * 0.22,
        };
      });

      const size = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
      };
      size(); addEventListener("resize", size);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px" });
      io.observe(el);

      const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      const t0 = performance.now();
      let last = t0;
      const fovT = Math.tan((35 * Math.PI) / 360);
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) { last = performance.now(); return; }
        const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
        const t = (now - t0) / 1000;
        const K = ss(0.55, 0.85, prog);
        papers.forEach((q, i) => {
          // each sheet joins the stack a little after the one before it, and eases in (never jumps)
          const target = Math.min(1, Math.max(0, K * 1.5 - (i / N) * 0.5));
          q.k += (target - q.k) * Math.min(1, dt * 4);
          const k = q.k * q.k * (3 - 2 * q.k);
          q.u = (q.u + dt * q.speed * (1 - k)) % 1;
          const d = cam.position.z - q.z, hw = fovT * d * cam.aspect, hh = fovT * d;
          const margin = q.s * 1.4;                          // fully off-screen before it wraps round
          const fx = -hw - margin + q.u * (hw + margin) * 2;
          const fy = q.up * hh * q.band + Math.sin(t * 0.5 + i) * 0.18;
          q.m.position.set(fx + (q.sx - fx) * k, fy + (q.sy - fy) * k, q.z + (0.4 + i * 0.03 - q.z) * k);
          const tumble = 1 - k;
          q.m.rotation.set(
            Math.sin(t * 0.6 + q.rx) * 0.8 * tumble,
            (Math.sin(t * 0.45 + q.ry) * 0.7 + q.u * 1.1) * tumble,
            (Math.sin(t * 0.35 + q.rz) * 0.6 - 0.25) * tumble + q.sr * k
          );
          const sc = q.s + ((phone ? 1 : 1.15) - q.s) * k;
          q.m.scale.set(sc, sc, sc);
          q.mat.uniforms.uTime.value = t;
          q.mat.uniforms.uBend.value = 1 - k * 0.96;
          q.mat.uniforms.uCurl.value = (0.4 + (i % 3) * 0.25) * (1 - k) + 0.04 * k;
        });
        // paint far-to-near so sheets never cut through each other
        [...papers].sort((a, b) => a.m.position.z - b.m.position.z).forEach((q, o) => (q.m.renderOrder = o));
        renderer.render(scene, cam);
      };
      loop();
      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size);
        papers.forEach((q) => { q.mat.uniforms.uTex.value.dispose(); q.mat.dispose(); });
        geo.dispose(); renderer.dispose();
      };
    })();
    return () => { alive = false; removeEventListener("scroll", onScroll); cleanup(); };
  }, []);

  const stage = p < 0.56 ? 0 : 1;
  const active = Math.min(FLY_WORDS.length - 1, Math.floor((p / 0.56) * FLY_WORDS.length));

  return (
    <section className="fly" ref={sec} aria-label="His papers">
      <div className="fly-pin">
        <canvas ref={cv} className="fly-cv" aria-hidden />
        <div className={`fly-copy s${stage}`}>
          <div className="fly-a">
            <p className="label">{METRICS.papers} papers and counting</p>
            <h2 className="fly-h">Every paper asks<br />the same question:<br /><em>does this plant work?</em></h2>
            <ul className="fly-words" aria-label="What he tests plants for">
              {FLY_WORDS.map((w, i) => <li key={w} className={i === active ? "on" : i < active ? "past" : ""}>{w}</li>)}
            </ul>
          </div>
          <div className="fly-b">
            <h2 className="fly-h">All of them,<br /><em>in one place.</em></h2>
            <Link href="/publications" className="btn big"><span>Browse every paper</span><i>→</i></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
