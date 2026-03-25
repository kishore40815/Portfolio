import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/portfolioData';

function MinimalNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => {
      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = '#hero';
      const scrollPosition = window.scrollY + 140;

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          current = `#${section.id}`;
        }
      });

      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-3 z-40 mx-auto w-[min(94%,980px)] rounded-2xl border border-white/12 bg-[rgba(14,14,16,0.55)] px-4 py-3 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <a href="#hero" className="font-display text-lg font-semibold text-white">
          R. Kishore
        </a>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link-glow text-sm text-slate-300 transition hover:text-[var(--primary)] ${
                active === link.href ? 'is-active text-white' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
        >
          {open ? <X size={17} /> : <Menu size={17} />}
        </button>
      </div>

      {open && (
        <nav className="mt-3 grid gap-1 border-t border-white/10 pt-3 md:hidden" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActive(link.href);
                setOpen(false);
              }}
              className="rounded-lg px-2 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-[var(--primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 -bottom-px h-px bg-gradient-to-r from-transparent via-[var(--secondary)]/60 to-transparent" />
    </header>
  );
}

export default MinimalNav;
