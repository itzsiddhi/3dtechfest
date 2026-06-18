import ScrollReveal from '../components/ScrollReveal';
import CounterAnimation from '../components/CounterAnimation';

const STATS = [
  { end: 180000, suffix: '+', label: 'Participants',  sub: '50+ countries' },
  { end: 28,     suffix: '',  label: 'Year Legacy',   sub: 'Since 1998' },
  { end: 1500,   suffix: 'K+', label: 'Prize Pool',   sub: 'USD total' },
  { end: 350,    suffix: '+', label: 'Events',        sub: '10 verticals' },
];

export default function Stats() {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />
      <div className="divider absolute bottom-0 left-0 right-0" />
      <div className="absolute inset-0 grid-bg" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#1e2a40]">
          {STATS.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 100}>
              <div className="bg-[#03050f] px-8 py-10 text-center group hover:bg-[#0a0e1a] transition-colors duration-300">
                <CounterAnimation end={s.end} suffix={s.suffix} />
                <p className="font-display font-semibold text-white tracking-wider mt-2 text-lg">{s.label}</p>
                <p className="font-mono text-[10px] text-slate-600 tracking-widest mt-1 uppercase">{s.sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
