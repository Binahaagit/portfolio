import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "top", label: "Index", num: "00" },
  { id: "about", label: "Case 000", num: "01" },
  { id: "work", label: "Selected Work", num: "02" },
  { id: "journey", label: "Key Ring", num: "03" },
  { id: "experience", label: "Dossier", num: "04" },
  { id: "contact", label: "Transmit", num: "05" },
];

export default function Nav() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop rail */}
      <nav
        aria-label="Section index"
        className="hidden md:flex fixed left-0 top-0 h-full w-16 lg:w-20 flex-col items-center justify-between py-8 border-r border-line z-40 bg-ink/80 backdrop-blur-sm"
      >
        <a
          href="#top"
          className="font-mono text-brass text-xs tracking-widest2 [writing-mode:vertical-rl] rotate-180"
        >
          B.M.J.
        </a>
        <ul className="flex flex-col gap-6">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={`group flex flex-col items-center gap-1 font-mono text-[10px] tracking-widest2 transition-colors ${
                  active === s.id ? "text-brass" : "text-parchment/40 hover:text-parchment"
                }`}
                title={s.label}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    active === s.id ? "bg-brass" : "bg-parchment/30 group-hover:bg-parchment/60"
                  }`}
                />
                {s.num}
              </a>
            </li>
          ))}
        </ul>
        <span className="font-mono text-parchment/30 text-[10px] [writing-mode:vertical-rl] rotate-180">
          est. 2026
        </span>
      </nav>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-4 bg-ink/90 backdrop-blur-sm border-b border-line">
        <a href="#top" className="font-mono text-brass text-xs tracking-widest2">
          B.M.J. — CASE INDEX
        </a>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          className="font-mono text-parchment text-xs border border-line px-3 py-1.5"
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden fixed top-[52px] left-0 right-0 z-30 bg-ink border-b border-line px-5 py-4"
        >
          <ul className="flex flex-col gap-3">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm text-parchment/80 hover:text-brass flex items-center gap-3"
                >
                  <span className="text-brass">{s.num}</span> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
