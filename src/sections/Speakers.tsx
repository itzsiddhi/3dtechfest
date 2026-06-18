import ScrollReveal from '../components/ScrollReveal';
import { ExternalLink } from 'lucide-react';

const SPEAKERS = [
  {
    name: 'Dr. Tessy Thomas',
    role: 'Director General — Aeronautical Systems',
    org: 'DRDO, India',
    topic: '"Missile Woman of India" on defence technology and indigenous innovation',
    image: 'https://images.pexels.com/photos/3796217/pexels-photo-3796217.jpeg?auto=compress&cs=tinysrgb&w=600',
    track: 'Defence & Space',
  },
  {
    name: 'Dr. Demis Hassabis',
    role: 'Co-Founder & CEO',
    org: 'Google DeepMind',
    topic: 'The path to artificial general intelligence and making AI beneficial for all',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
    track: 'AI & AGI',
  },
  {
    name: 'Sunita Williams',
    role: 'NASA Astronaut',
    org: 'NASA / ISS Expedition',
    topic: 'Life aboard the International Space Station and the future of human spaceflight',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600',
    track: 'Space',
  },
  {
    name: 'Prof. Yann LeCun',
    role: 'Chief AI Scientist',
    org: 'Meta AI / NYU',
    topic: 'Why large language models aren\'t enough and the future of world-model AI',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600',
    track: 'Deep Learning',
  },
  {
    name: 'Dr. Kiran Mazumdar-Shaw',
    role: 'Executive Chairperson',
    org: 'Biocon Limited',
    topic: 'Biotech entrepreneurship and making life-saving medicines accessible at scale',
    image: 'https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=600',
    track: 'Biotech',
  },
  {
    name: 'Marc Raibert',
    role: 'Founder & Executive Director',
    org: 'Boston Dynamics AI Institute',
    topic: 'Building robots that move like living beings — 40 years at the frontier',
    image: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=600',
    track: 'Robotics',
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute right-0 top-0 w-[380px] h-[380px] rounded-full bg-blue-600/4 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="section-header">
            <span className="tag">Speakers</span>
            <h2 className="font-display font-bold text-white mt-5" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              Minds Rewriting<br />
              <span className="text-gradient-blue">The Future</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mt-4 text-base leading-relaxed">
              Nobel laureates. Turing Award winners. ISRO directors. Astronauts. Founders. Every year Techfest brings the people building tomorrow.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPEAKERS.map((s, i) => (
            <ScrollReveal key={s.name} delay={i * 80}>
              <div className="speaker-card group relative overflow-hidden bg-[#0a0e1a] border border-[#1e2a40] hover:border-sky-400/25 transition-all duration-500">
                {/* Photo */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 scale-[1.06] group-hover:scale-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e1a] via-[#0a0e1a]/40 to-transparent" />
                  <div
                    className="speaker-overlay absolute inset-0 opacity-0 transition-opacity duration-500"
                    style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.15), transparent)' }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="tag text-[9px]">{s.track}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display font-bold text-white tracking-wide text-base leading-tight">{s.name}</h3>
                  <p className="text-slate-500 text-sm mt-1">
                    {s.role}
                    <span className="text-slate-700"> · </span>
                    <span className="text-sky-400/70">{s.org}</span>
                  </p>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed line-clamp-2">"{s.topic}"</p>

                  <div className="mt-4 pt-4 border-t border-[#1e2a40]">
                    <button className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase text-slate-600 hover:text-sky-400 transition-colors">
                      <ExternalLink size={11} />
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="text-center mt-12">
            <p className="font-mono text-xs text-slate-600 mb-5 tracking-widest">+94 more speakers · Lineup announced monthly</p>
            <button className="btn-outline">Full Speaker List</button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
