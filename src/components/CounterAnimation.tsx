import { useEffect, useRef, useState } from 'react';

interface Props {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export default function CounterAnimation({ end, suffix = '', prefix = '', duration = 2200 }: Props) {
  const [count, setCount] = useState(0);
  const ref   = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p  = Math.min((now - t0) / duration, 1);
            const e  = 1 - Math.pow(1 - p, 4);
            setCount(Math.floor(e * end));
            if (p < 1) requestAnimationFrame(tick);
            else setCount(end);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="counter-value">
      {prefix}{count >= 1000 ? count.toLocaleString() : count}{suffix}
    </span>
  );
}
