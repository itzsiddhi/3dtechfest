import { useEffect, useRef } from 'react';
import { ArrowDown, MapPin, Calendar, Radio, ChevronRight } from 'lucide-react';
import HeroCanvas from '../components/HeroCanvas';
import Countdown from '../components/Countdown';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(36px)';
    const t = setTimeout(() => {
      el.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D background */}
      <HeroCanvas />

      {/* Depth overlays */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#03050f]/60 via-transparent to-[#03050f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#03050f]/50 via-transparent to-[#03050f]/50" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="scanline" style={{ animationDelay: '4s' }} />
        </div>
      </div>

      {/* Centre glow */}
      <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
        <div className="w-[700px] h-[700px] rounded-full bg-blue-700/5 blur-[150px]" />
      </div>

      {/* Content — padded top so it clears the fixed navbar */}
      <div
        ref={ref}
        className="relative z-20 text-center px-6 w-full max-w-5xl mx-auto py-32"
      >
        {/* Overline */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="h-px w-10 bg-sky-400/30" />
          <p className="font-mono text-sky-400/60 text-[11px] tracking-[0.45em] uppercase">
            IIT Bombay Presents
          </p>
          <div className="h-px w-10 bg-sky-400/30" />
        </div>

        {/* Main wordmark */}
        <div className="relative mb-4">
          <h1
            className="glitch font-display font-black text-white leading-none select-none"
            data-text="TECHFEST"
            style={{ fontSize: 'clamp(4rem, 15vw, 12rem)', letterSpacing: '-0.01em' }}
          >
            TECH<span className="text-gradient-blue">FEST</span>
          </h1>
        </div>

        {/* Year rule */}
        <div className="flex items-center justify-center gap-4 mb-7">
          <div className="flex-1 max-w-[70px] h-px bg-gradient-to-r from-transparent to-sky-400/25" />
          <span className="font-mono text-sky-400/60 text-base tracking-[0.55em]">2026</span>
          <div className="flex-1 max-w-[70px] h-px bg-gradient-to-l from-transparent to-sky-400/25" />
        </div>

        {/* Tag badge */}
        <div className="flex justify-center mb-6">
          <span className="tag">Asia's Largest Science &amp; Technology Festival</span>
        </div>

        {/* Subtext */}
        <p className="text-slate-400 max-w-lg mx-auto text-base leading-relaxed mb-8">
          Three transformative days where the world's brightest minds converge.
          Join <span className="text-sky-400 font-semibold">180,000+</span> innovators at India's most iconic campus.
        </p>

        {/* Meta pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          {[
            { icon: Calendar, text: 'Jan 15–17, 2026' },
            { icon: MapPin,   text: 'IIT Bombay, Powai, Mumbai' },
            { icon: Radio,    text: 'Registration Open', pulse: true },
          ].map(({ icon: Icon, text, pulse }) => (
            <span
              key={text}
              className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-slate-500 uppercase"
            >
              <Icon size={10} className={pulse ? 'text-emerald-400 animate-pulse' : 'text-sky-400/50'} />
              {text}
            </span>
          ))}
        </div>

        {/* Countdown */}
        <div className="flex flex-col items-center gap-2 mb-10">
          <p className="font-mono text-[9px] tracking-[0.45em] text-slate-700 uppercase">
            Event Starts In
          </p>
          <Countdown />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Register Now
            <ChevronRight size={14} />
          </button>
          <button
            onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline"
          >
            Explore Events
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5">
        <span className="font-mono text-[8px] text-slate-700 tracking-[0.45em] uppercase">Scroll</span>
        <ArrowDown size={13} className="text-sky-400/25 animate-bounce" />
      </div>
    </section>
  );
}
