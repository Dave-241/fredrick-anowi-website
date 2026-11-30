"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/** Smooth scroll, reveal-on-enter, word fills, parallax and counters for every page. */
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    (window as any).__lenis = lenis;
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    (window as any).__lenis?.scrollTo(0, { immediate: true });
    const phone = innerWidth < 900;

    // reveal as soon as things enter (a little before, on phones)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        const delay = phone ? Math.min(Number(el.dataset.delay || 0), 120) : Number(el.dataset.delay || 0);
        setTimeout(() => el.classList.add("in"), delay);
        io.unobserve(el);
      }
    }, { rootMargin: phone ? "0px 0px 10% 0px" : "0px 0px -5% 0px", threshold: 0 });
    document.querySelectorAll(".rv, .bt-wrap, .draw").forEach((el) => io.observe(el));

    // counters
    const co = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count), dur = 1600, t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = v.toLocaleString();
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      }
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach((el) => co.observe(el));

    // scroll-linked: word fill + parallax
    const fills = [...document.querySelectorAll<HTMLElement>("[data-fill]")];
    const pars = [...document.querySelectorAll<HTMLElement>("[data-par]")];
    const steps = [...document.querySelectorAll<HTMLElement>("[data-steps]")];
    let ticking = false;
    const update = () => {
      ticking = false;
      const h = innerHeight;
      for (const f of fills) {
        const r = f.getBoundingClientRect();
        const start = h * (phone ? 0.92 : 0.85), end = h * (phone ? 0.35 : 0.3);
        const k = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
        const words = f.querySelectorAll<HTMLElement>(".w");
        const lit = Math.round(k * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < lit));
      }
      // timelines: --p is how far the line has drawn, .on marks passed items, data-cur the current one
      for (const s of steps) {
        const r = s.getBoundingClientRect(), mid = h * 0.55;
        s.style.setProperty("--p", Math.min(1, Math.max(0, (mid - r.top) / r.height)).toFixed(3));
        const items = s.querySelectorAll<HTMLElement>("[data-step]");
        let cur = items[0]?.dataset.step || "", kind = items[0]?.dataset.kind || "";
        items.forEach((it) => { const on = it.getBoundingClientRect().top < mid; it.classList.toggle("on", on); if (on) { cur = it.dataset.step || ""; kind = it.dataset.kind || ""; } });
        s.dataset.cur = cur; s.dataset.kind = kind;
        s.querySelectorAll<HTMLElement>("[data-cur-out]").forEach((o) => { if (o.textContent !== cur) { o.textContent = cur; o.classList.remove("tick"); void o.offsetWidth; o.classList.add("tick"); } });
        s.querySelectorAll<HTMLElement>("[data-kind-out]").forEach((o) => { o.textContent = kind; });
      }
      for (const p of pars) {
        const r = p.getBoundingClientRect();
        const c = (r.top + r.height / 2 - h / 2) / h;
        const v = -c * Number(p.dataset.par) * 100;
        p.style.setProperty("--par", `${v.toFixed(1)}px`);
        p.style.setProperty("--parn", v.toFixed(1));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    return () => { io.disconnect(); co.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [path]);

  return null;
}
