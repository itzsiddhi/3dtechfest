import { useState, useEffect } from 'react';

// Techfest 2026: January 15 09:00 IST
const TARGET = new Date('2026-01-15T09:00:00+05:30').getTime();

interface T { days: number; hours: number; minutes: number; seconds: number; }

function calc(): T {
  const d = Math.max(0, TARGET - Date.now());
  return {
    days:    Math.floor(d / 86400000),
    hours:   Math.floor((d / 3600000) % 24),
    minutes: Math.floor((d / 60000) % 60),
    seconds: Math.floor((d / 1000) % 60),
  };
}

export default function Countdown() {
  const [t, setT] = useState<T>(calc);

  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days',    v: t.days },
    { label: 'Hours',   v: t.hours },
    { label: 'Mins',    v: t.minutes },
    { label: 'Secs',    v: t.seconds },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {units.map(({ label, v }, i) => (
        <div key={label} className="flex items-center gap-2 sm:gap-3">
          <div className="countdown-box">
            <div
              className="font-display font-bold text-white leading-none tabular-nums"
              style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)' }}
            >
              {String(v).padStart(2, '0')}
            </div>
            <div className="font-mono text-[9px] tracking-widest text-sky-400/60 mt-1.5 uppercase">{label}</div>
          </div>
          {i < 3 && (
            <span className="font-display font-bold text-sky-400/30 text-xl leading-none mb-1">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
