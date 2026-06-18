import ScrollReveal from '../components/ScrollReveal';

const RECORDS = [
  { value: '#1',   label: 'Student S&T Festival',         sub: 'Asia-Pacific · Limca Book' },
  { value: '76',   label: 'Countries Represented',        sub: 'Global delegation' },
  { value: '$8M+', label: 'Cumulative Prize Money',       sub: 'Since 1998 inception' },
  { value: '2M+',  label: 'Total Attendees All Editions', sub: 'Over 28 years' },
];

const EDITIONS = [
  {
    year: '2025', theme: 'Beyond Boundaries', participants: '180,000+',
    highlight: 'First hybrid edition with 500K+ virtual viewers globally',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2024', theme: 'Quantum Horizons', participants: '160,000+',
    highlight: 'IBM unveiled India\'s first live quantum computing demonstration',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    year: '2023', theme: 'Nexus of Realities', participants: '145,000+',
    highlight: 'Live robot-assisted surgery demonstration by Apollo Hospitals',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Legacy() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute right-0 top-1/2 w-[350px] h-[350px] rounded-full bg-blue-600/4 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        <ScrollReveal>
          <div className="section-header">
            <span className="tag">Legacy</span>
            <h2 className="font-display font-bold text-white mt-5" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              A Record-Breaking<br />
              <span className="text-gradient-blue">28-Year Legacy</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mt-4 text-base leading-relaxed">
              Every Techfest edition sets new records. We don't just host a festival — we define a generation's relationship with technology.
            </p>
          </div>
        </ScrollReveal>

        {/* Record cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#1e2a40] mb-20">
          {RECORDS.map((r, i) => (
            <ScrollReveal key={r.label} delay={i * 80}>
              <div className="bg-[#03050f] px-8 py-10 text-center group hover:bg-[#0a0e1a] transition-colors duration-300">
                <p className="font-display font-bold text-sky-400 group-hover:text-blue-300 transition-colors" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
                  {r.value}
                </p>
                <p className="text-white font-semibold text-sm mt-2">{r.label}</p>
                <p className="font-mono text-[10px] text-slate-600 tracking-widest mt-1 uppercase">{r.sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Past editions */}
        <ScrollReveal>
          <h3 className="font-display font-bold text-white text-xl tracking-wide mb-7">
            Past Editions
            <span className="font-sans text-sm text-slate-600 ml-3 font-normal tracking-normal">— reliving the moments</span>
          </h3>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-4">
          {EDITIONS.map((ed, i) => (
            <ScrollReveal key={ed.year} delay={i * 90}>
              <div className="group relative overflow-hidden bg-[#0a0e1a] border border-[#1e2a40] hover:border-sky-400/25 transition-all duration-500">
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                  <img
                    src={ed.image}
                    alt={`Techfest ${ed.year}`}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 scale-[1.06] group-hover:scale-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/50 to-transparent" />
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.1), transparent)' }}
                  />
                  <div className="absolute top-3 right-3">
                    <span className="font-display font-bold text-sky-400 text-2xl leading-none">{ed.year}</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-mono text-[9px] text-sky-400/50 tracking-widest uppercase mb-1">Theme</p>
                  <h4 className="font-display font-bold text-white tracking-wide mb-2">{ed.theme}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed mb-3">{ed.highlight}</p>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    <span className="font-mono text-[10px] text-slate-500 tracking-widest">{ed.participants} participants</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
