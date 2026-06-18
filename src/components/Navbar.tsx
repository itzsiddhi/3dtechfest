import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = ['About', 'Events', 'Speakers', 'Schedule', 'Register'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
      scrolled ? 'bg-[#03050f]/95 backdrop-blur-xl border-b border-[#1e2a40] shadow-xl shadow-black/20' : ''
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

        {/* ── Logo ── */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-baseline gap-2 flex-shrink-0"
        >
          <span
            className="font-display font-bold text-white leading-none"
            style={{ fontSize: '1.25rem', letterSpacing: '0.15em' }}
          >
            TECH<span className="text-sky-400">FEST</span>
          </span>
          <span className="font-mono text-sky-400/40 text-xs leading-none">'26</span>
          <span className="hidden sm:inline font-mono text-[9px] tracking-[0.25em] text-slate-600 uppercase leading-none border-l border-[#1e2a40] pl-2 ml-1">
            IIT Bombay
          </span>
        </button>

        {/* ── Desktop links ── */}
        <div className="hidden md:flex items-center gap-7 flex-1 justify-center">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-mono text-[11px] tracking-[0.18em] text-slate-400 hover:text-white uppercase transition-colors duration-200 relative group whitespace-nowrap"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-sky-400 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* ── CTA ── */}
        <button
          onClick={() => scrollTo('Register')}
          className="hidden md:inline-flex items-center gap-2 btn-primary flex-shrink-0"
        >
          Register
        </button>

        {/* ── Mobile hamburger ── */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-400 hover:text-white transition-colors p-1 flex-shrink-0"
          aria-label="Toggle menu"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div className="md:hidden bg-[#03050f]/98 backdrop-blur-xl border-t border-[#1e2a40] px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left font-mono text-xs tracking-widest text-slate-400 hover:text-sky-400 uppercase py-3 border-b border-[#1e2a40]/50 last:border-0 transition-colors"
            >
              {link}
            </button>
          ))}
          <div className="pt-3">
            <button onClick={() => scrollTo('Register')} className="btn-primary w-full justify-center">
              Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
