import ScrollReveal from '../components/ScrollReveal';

const SPONSORS = [
  'Google', 'Microsoft', 'ISRO', 'Tata Consultancy Services',
  'Reliance Industries', 'Infosys', 'Wipro', 'Samsung R&D',
  'Qualcomm', 'Texas Instruments', 'DRDO', 'Amazon AWS',
  'Intel', 'IBM Research', 'Bosch', 'Siemens',
];

export default function Sponsors() {
  const doubled = [...SPONSORS, ...SPONSORS];

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />
      <div className="divider absolute bottom-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 mb-10">
        <ScrollReveal>
          <div className="section-header" style={{ marginBottom: '1rem' }}>
            <span className="tag">Partners & Sponsors</span>
            <h2 className="font-display font-bold text-white mt-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              Backed by the World's <span className="text-gradient-blue">Best</span>
            </h2>
            <p className="font-mono text-[10px] text-slate-600 tracking-widest uppercase mt-3">
              Title Sponsors · Knowledge Partners · Technology Partners · Media Partners
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden border-y border-[#1e2a40]">
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#03050f] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#03050f] to-transparent z-10 pointer-events-none" />

        <div className="marquee-track py-1">
          {doubled.map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-1 flex items-center justify-center px-8 py-4 border-x border-[#1e2a40] hover:bg-blue-600/4 hover:border-sky-400/15 transition-all duration-300 cursor-default"
              style={{ minWidth: '190px' }}
            >
              <span className="font-display font-semibold text-slate-600 hover:text-slate-300 transition-colors text-sm tracking-wider whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10">
        <ScrollReveal>
          <div className="text-center">
            <p className="font-mono text-[11px] text-slate-600 tracking-widest uppercase mb-4">
              Interested in sponsoring Techfest 2026?
            </p>
            <button className="btn-outline">Download Sponsorship Deck</button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
