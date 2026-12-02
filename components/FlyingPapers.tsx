"use client";
/* After readily.ai: blank sheets drift across the screen behind a list of what he studies plants for,
   then gather into a ring around the paper count, while the background turns forest green.
   The words are in the normal page flow (nothing pinned can overflow a short window), the ring is
   sized from the window, and the sheets are measured against real DOM boxes every frame. */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { FLY_WORDS, METRICS } from "@/lib/content";
import { Arrow } from "./Bits";

const VERT = /* glsl */ `
  uniform float uTime; uniform float uBend; uniform float uPhase; uniform float uCurl;
  varying vec2 vUv; varying vec3 vN;
  float f(vec2 p){
    float a = sin(p.x*2.2 + uTime*1.7 + uPhase)*0.16*uBend;
    float b = sin(p.y*2.6 + uTime*1.3 + uPhase*1.7)*0.10*uBend;
    float c = pow(max(0.0, p.x+p.y-0.6), 2.0)*uCurl;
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
    float l = 0.7 + 0.34*d;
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

const ss = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export default function FlyingPapers() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const bWrap = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let alive = true, raf = 0, visible = false;
    const el = sec.current!, canvas = cv.current!, bw = bWrap.current!, rg = ring.current!, ul = words.current!;
    const lis = Array.from(ul.children) as HTMLElement[];

    // section progress, read every frame (works with Lenis and plain scrolling alike)
    let kB = 0;
    const read = () => {
      const vh = innerHeight;
      const r = bw.getBoundingClientRect();
      const pb = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      // phones: the ring forms in the first quarter of the pinned stretch, so it happens quickly
      const ph = innerWidth < 760;
      kB = ss(0.0, ph ? 0.24 : 0.42, pb);
      el.style.setProperty("--gk", ss(0.0, ph ? 0.18 : 0.3, pb).toFixed(3));
      el.classList.toggle("is-b", pb > (ph ? 0.18 : 0.3));
      el.classList.toggle("is-done", pb > (ph ? 0.3 : 0.5));
      // the word nearest the middle of the screen lights up
      let best = -1, bd = 1e9;
      lis.forEach((li, i) => {
        const b = li.getBoundingClientRect();
        const d = Math.abs(b.top + b.height / 2 - vh * 0.5);
        if (d < bd) { bd = d; best = i; }
      });
      lis.forEach((li, i) => {
        const b = li.getBoundingClientRect();
        li.classList.toggle("on", i === best && bd < vh * 0.32);
        li.classList.toggle("past", b.top + b.height / 2 < vh * 0.5 && i !== best);
      });
    };

    let cleanup = () => {};
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);

    (async () => {
      const THREE = await import("three");
      if (!alive) return;
      const phone = innerWidth < 760;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
      const scene = new THREE.Scene();
      const FOV = 35;
      const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
      cam.position.set(0, 0, 10);
      const N = 7;
      const geo = new THREE.PlaneGeometry(1, 1.31, 22, 26);
      type P = { m: any; mat: any; up: number; band: number; z: number; speed: number; u: number; k: number; s: number; rx: number; ry: number; rz: number };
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
          m, mat, up: i % 2 ? 1 : -1, band: 0.35 + ((i * 0.37) % 1) * 0.55,
          z: -2.5 + ((i * 0.53) % 1) * 2.5, speed: 0.03 + ((i * 0.29) % 1) * 0.025, u: (i / N + (i % 2) * 0.07) % 1, k: 0,
          s: (phone ? 0.5 : 1) + ((i * 0.43) % 1) * (phone ? 0.18 : 0.3), rx: (i % 5) * 0.4, ry: (i % 3) * 0.7, rz: (i % 4) * 0.5,
        };
      });

      let W = 1, H = 1;
      const size = () => {
        W = canvas.clientWidth; H = canvas.clientHeight;
        renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
      };
      size(); addEventListener("resize", size);
      const ro = new ResizeObserver(size); ro.observe(canvas);

      const tanH = Math.tan((FOV * Math.PI) / 360);
      const t0 = performance.now();
      let last = t0, spin = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) { last = performance.now(); return; }
        read();
        const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
        const t = (now - t0) / 1000;
        // the ring, in world units at z = 0 (the plane the sheets settle on)
        const rr = rg.getBoundingClientRect();
        const upx = (2 * tanH * cam.position.z) / H;               // world units per CSS pixel at z = 0
        const cx = (rr.left + rr.width / 2 - W / 2) * upx, cy = -(rr.top + rr.height / 2 - H / 2) * upx;
        const R = (rr.width / 2) * upx;
        const sheet = (R * 0.62) / 1.31;                           // a sheet's height is 62% of the radius
        spin += dt * 0.12 * kB;
        papers.forEach((q, i) => {
          const target = Math.min(1, Math.max(0, kB * (phone ? 2.2 : 1.7) - (i / N) * (phone ? 0.5 : 0.7)));
          q.k += (target - q.k) * Math.min(1, dt * (phone ? 8 : 4.5));
          const k = q.k * q.k * (3 - 2 * q.k);
          q.u = (q.u + dt * q.speed * (phone ? 1.7 : 1) * (1 - k)) % 1;
          const d = cam.position.z - q.z, hw = tanH * d * cam.aspect, hh = tanH * d;
          const margin = q.s * 1.4;                                // fully off-screen before it wraps round
          // tall, narrow screens: the sheets float upward in lanes that stay inside the screen width
          const tall = cam.aspect < 0.85;
          const lane = (((i * 0.618) % 1) * 2 - 1) * Math.max(0, hw - q.s * 0.75);
          const fx = tall ? lane + Math.sin(t * 0.4 + i) * 0.08 : -hw - margin + q.u * (hw + margin) * 2;
          const fy = tall ? -hh - margin + q.u * (hh + margin) * 2 : q.up * hh * q.band + Math.sin(t * 0.5 + i) * 0.18;
          const a = (i / N) * Math.PI * 2 + spin - Math.PI / 2;
          const tx = cx + Math.cos(a) * R * 0.74, ty = cy + Math.sin(a) * R * 0.74;
          q.m.position.set(fx + (tx - fx) * k, fy + (ty - fy) * k, q.z * (1 - k));
          const tumble = (1 - k) * (tall ? 0.55 : 1);
          q.m.rotation.set(
            Math.sin(t * 0.6 + q.rx) * 0.8 * tumble,
            (Math.sin(t * 0.45 + q.ry) * 0.7 + q.u * 1.1) * tumble,
            (Math.sin(t * 0.35 + q.rz) * 0.6 - 0.25) * tumble + (a + Math.PI / 2) * k
          );
          const sc = q.s + (sheet - q.s) * k;
          q.m.scale.set(sc, sc, sc);
          q.mat.uniforms.uTime.value = t;
          q.mat.uniforms.uBend.value = 1 - k * 0.97;
          q.mat.uniforms.uCurl.value = (0.4 + (i % 3) * 0.25) * (1 - k);
        });
        [...papers].sort((a, b) => a.m.position.z - b.m.position.z).forEach((q, o) => (q.m.renderOrder = o));
        renderer.render(scene, cam);
      };
      loop();
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("resize", size);
        papers.forEach((q) => { q.mat.uniforms.uTex.value.dispose(); q.mat.dispose(); });
        geo.dispose(); renderer.dispose();
      };
    })();
    // without WebGL (or before it loads) the words still light up
    const onScroll = () => read();
    addEventListener("scroll", onScroll, { passive: true });
    read();
    return () => { alive = false; io.disconnect(); removeEventListener("scroll", onScroll); cleanup(); };
  }, []);

  return (
    <section className="fly" ref={sec} aria-label="His papers">
      <div className="fly-stage" aria-hidden>
        <div className="fly-bg" />
        <canvas ref={cv} className="fly-cv" />
      </div>

      <div className="fly-a">
        <p className="label">{METRICS.papers} papers and counting</p>
        <h2 className="fly-h">Every paper asks the same question: <em>does this plant work?</em></h2>
        <p className="fly-sub label">Studied for</p>
        <ul className="fly-words" ref={words} aria-label="What he studies plants for">
          {FLY_WORDS.map((w) => <li key={w}>{w}</li>)}
        </ul>
      </div>

      <div className="fly-b" ref={bWrap}>
        <div className="fly-b-pin">
          <div className="fly-ring" ref={ring}>
            <span className="fly-count"><b>{METRICS.papers}</b>papers</span>
          </div>
          <div className="fly-b-copy">
            <h2 className="fly-h">All of them, <em>in one place.</em></h2>
            <p>Search them by plant, by year or by journal.</p>
            <Link href="/publications" className="btn big fly-btn"><span>Browse every paper</span><Arrow /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
