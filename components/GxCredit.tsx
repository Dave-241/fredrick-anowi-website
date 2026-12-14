// Gen X House credit line for the footer. It takes the footer's own colour and font.
export default function GxCredit() {
  return (
    <a
      href="https://agency.genxhouse.com"
      target="_blank"
      rel="noopener"
      aria-label="Designed and developed by Gen X House. Davis Isibor, Founder"
      style={{ display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: "10px 12px", color: "var(--gx-credit, inherit)", textDecoration: "none", fontSize: 15, lineHeight: 1.3, letterSpacing: 0, textTransform: "none", fontWeight: 400 }}
    >
      <span aria-hidden="true" style={{ width: 30, height: 16, flex: "none", backgroundColor: "currentColor", WebkitMask: "url(/gx-mark.svg) center / contain no-repeat", mask: "url(/gx-mark.svg) center / contain no-repeat" }} />
      <span>
        Designed and developed by <strong style={{ fontWeight: 700 }}>Gen X House</strong>
      </span>
      <span className="gx-sep" aria-hidden="true" style={{ width: 1, height: 22, background: "currentColor", opacity: 0.3 }} />
      <style>{"@media (max-width: 600px) { .gx-sep { display: none } }"}</style>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
        <img src="/gx-davis.webp" alt="" width={28} height={28} loading="lazy" style={{ width: 28, height: 28, maxWidth: "none", borderRadius: "50%", objectFit: "cover", display: "block" }} />
        Davis Isibor, Founder
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 10L10 4M5 4h5v5" />
        </svg>
      </span>
    </a>
  );
}
