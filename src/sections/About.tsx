import ScrollReveal from '../components/ScrollReveal';
import FloatingOrb from '../components/FloatingOrb';
import { Cpu, Globe, Layers, Rocket, Award, Users, Trophy } from 'lucide-react';

const PILLARS = [
  { icon: Cpu,    title: 'Artificial Intelligence', desc: 'Foundation models, AGI research, and the sharpest ML minds on the planet.' },
  { icon: Globe,  title: 'Space & Aerospace',       desc: 'Satellite systems, propulsion, planetary science, new space economy.' },
  { icon: Layers, title: 'Quantum Computing',       desc: 'Quantum algorithms, cryptography, photonics, next-gen hardware.' },
  { icon: Rocket, title: 'Robotics & Automation',   desc: 'Autonomous systems, humanoid robots, swarm intelligence.' },
];

const TIMELINE = [
  { year: '1998', text: 'Founded at IIT Bombay — 2,000 participants' },
  { year: '2005', text: 'Declared Asia\'s largest science & tech festival' },
  { year: '2012', text: 'International participation from 50+ countries' },
  { year: '2018', text: 'Cumulative prize pool crosses $1 million USD' },
  { year: '2023', text: 'Hybrid model: 500K+ virtual global attendees' },
  { year: '2026', text: 'Celebrating 28 years — the largest edition ever' },
];

const ACCOLADES = [
  { icon: Award, label: '#1 Student S&T Festival', sub: 'Asia-Pacific · Limca Book of Records' },
  { icon: Users, label: '180,000+ Participants',   sub: 'Record 2025 Edition' },
  { icon: Trophy, label: '76 Countries Represented', sub: 'Global Delegation' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] rounded-full bg-blue-600/4 blur-[110px] pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-[280px] h-[280px] rounded-full bg-sky-400/4 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <ScrollReveal>
          <div className="section-header">
            <span className="tag">Our Story</span>
            <h2 className="font-display font-bold text-white leading-tight mt-5" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              28 Years of Pushing<br />
              <span className="text-gradient-blue">Human Limits</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-base leading-relaxed mt-4">
              Born in a campus dorm room in 1998, Techfest grew into the most recognised student-run science and technology festival on Earth.
            </p>
          </div>
        </ScrollReveal>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">

          {/* Timeline */}
          <ScrollReveal>
            <div className="space-y-0">
              {TIMELINE.map((m, i) => (
                <div key={m.year} className="flex gap-5 group">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full border-2 mt-[18px] flex-shrink-0 transition-all duration-300 group-hover:scale-150 ${
                      i === TIMELINE.length - 1
                        ? 'border-sky-400 bg-sky-400'
                        : 'border-slate-700 bg-[#03050f] group-hover:border-sky-400/60'
                    }`} />
                    {i < TIMELINE.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-[#1e2a40] to-transparent min-h-[24px]" />
                    )}
                  </div>
                  <div className="pb-5">
                    <span className="font-mono text-xs text-sky-400/70 tracking-widest">{m.year}</span>
                    <p className="text-slate-300 text-sm mt-0.5 group-hover:text-white transition-colors">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Orb + pillars */}
          <ScrollReveal delay={150}>
            <div className="flex justify-center mb-8">
              <FloatingOrb color={0x38bdf8} size={200} speed={0.7} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {PILLARS.map((p, i) => (
                <ScrollReveal key={p.title} delay={200 + i * 80}>
                  <div className="card p-5 h-full">
                    <p.icon size={17} className="text-sky-400 mb-3" />
                    <h4 className="text-white text-sm font-semibold mb-1.5 leading-snug">{p.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{p.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Accolades */}
        <ScrollReveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {ACCOLADES.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="card flex items-center gap-4 p-5">
                <div className="w-10 h-10 rounded-sm bg-blue-600/10 border border-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={17} className="text-sky-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{label}</p>
                  <p className="font-mono text-[10px] text-slate-500 tracking-wide mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
