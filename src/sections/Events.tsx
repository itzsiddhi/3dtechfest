import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { Code2, Mic, Trophy, Lightbulb, Users, Gamepad2, Brain, Satellite } from 'lucide-react';

const CATS = ['All', 'Competitions', 'Workshops', 'Talks', 'Exhibitions'];

const EVENTS = [
  {
    icon: Code2, title: 'Grand Hackathon',
    cat: 'Competitions', date: 'Jan 15–16', dur: '36 hrs', people: '800+', prize: '$30,000',
    desc: 'IIT Bombay\'s flagship 36-hour build sprint. Teams tackle real-world problems at the intersection of AI, sustainability, and infrastructure.',
    tags: ['AI', 'Web3', 'Hardware'],
  },
  {
    icon: Brain, title: 'Robotics Summit',
    cat: 'Talks', date: 'Jan 15', dur: '8 hrs', people: '2,500+', prize: null,
    desc: 'World-class researchers from Boston Dynamics, ISRO, and MIT share their vision for autonomous systems and machine intelligence.',
    tags: ['Robotics', 'AI', 'Control'],
  },
  {
    icon: Trophy, title: 'Robowar',
    cat: 'Competitions', date: 'Jan 16', dur: '10 hrs', people: '300+', prize: '$15,000',
    desc: 'India\'s fiercest combat robotics championship. Custom-built machines battle in a controlled arena — only the best survive.',
    tags: ['Robotics', 'Mech', 'Hardware'],
  },
  {
    icon: Lightbulb, title: 'Eureka! Biz Plan',
    cat: 'Competitions', date: 'Jan 15–17', dur: '3 days', people: '500+', prize: '$25,000',
    desc: 'Asia\'s oldest student entrepreneurship competition. Pitch your startup to premier VCs and win seed funding.',
    tags: ['Startup', 'VC', 'Pitch'],
  },
  {
    icon: Satellite, title: 'Space Tech Exhibition',
    cat: 'Exhibitions', date: 'Jan 15–17', dur: 'All days', people: '10,000+', prize: null,
    desc: 'Live demos from ISRO, SpaceX, and deep-tech startups. Scale models, mission simulations, and interactive displays.',
    tags: ['Space', 'ISRO', 'Aerospace'],
  },
  {
    icon: Mic, title: 'Lecture Series',
    cat: 'Talks', date: 'Jan 15–17', dur: '3 days', people: '5,000+', prize: null,
    desc: 'Talks from Nobel laureates, Turing Award winners, and industry titans. Sessions designed to reshape how you see technology.',
    tags: ['Research', 'Innovation', 'Future'],
  },
  {
    icon: Gamepad2, title: 'Code Rush',
    cat: 'Competitions', date: 'Jan 17', dur: '6 hrs', people: '400+', prize: '$8,000',
    desc: 'High-speed competitive programming across algorithms, data structures, and system design under time pressure.',
    tags: ['CP', 'Algorithms', 'DSA'],
  },
  {
    icon: Users, title: 'Startup Expo',
    cat: 'Exhibitions', date: 'Jan 16–17', dur: '2 days', people: '2,000+', prize: null,
    desc: 'Curated showcase of 60+ deep-tech startups building in robotics, biotech, climate, and AI. Network, demo, and invest.',
    tags: ['Startups', 'Deep Tech', 'VC'],
  },
  {
    icon: Lightbulb, title: 'AI & ML Workshop',
    cat: 'Workshops', date: 'Jan 15', dur: '5 hrs', people: '120', prize: null,
    desc: 'Hands-on session building production-grade ML pipelines: PyTorch, LLM fine-tuning, and deployment on edge hardware.',
    tags: ['PyTorch', 'LLMs', 'MLOps'],
  },
];

export default function Events() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? EVENTS : EVENTS.filter(e => e.cat === active);

  return (
    <section id="events" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-sky-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="section-header">
            <span className="tag">Events</span>
            <h2 className="font-display font-bold text-white mt-5" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              350+ Events Across<br />
              <span className="text-gradient-blue">10 Verticals</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mt-4 text-base leading-relaxed">
              From combat robotics to Nobel lectures — Techfest hosts the most diverse technical programming in Asia.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter tabs */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`font-mono text-[11px] tracking-widest uppercase px-5 py-2.5 border transition-all duration-200 ${
                  active === c
                    ? 'border-sky-400 bg-sky-400/10 text-sky-400'
                    : 'border-[#1e2a40] text-slate-500 hover:border-slate-500 hover:text-slate-300 bg-transparent'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((ev, i) => (
            <ScrollReveal key={ev.title} delay={i * 55}>
              <div className="card p-6 h-full flex flex-col">

                <div className="flex items-start justify-between mb-5">
                  <div className="w-9 h-9 rounded-sm bg-blue-600/10 border border-blue-600/20 flex items-center justify-center flex-shrink-0">
                    <ev.icon size={16} className="text-sky-400" />
                  </div>
                  {ev.prize && (
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-sky-400">{ev.prize}</p>
                      <p className="font-mono text-[9px] text-slate-600 tracking-widest uppercase">Prize</p>
                    </div>
                  )}
                </div>

                <p className="font-mono text-[9px] tracking-widest text-sky-400/50 uppercase mb-1.5">{ev.cat}</p>
                <h3 className="font-display font-bold text-white tracking-wide text-base mb-2.5">{ev.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{ev.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {ev.tags.map(t => (
                    <span key={t} className="font-mono text-[10px] px-2 py-0.5 border border-[#1e2a40] text-slate-500 bg-white/[0.02]">{t}</span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-3.5 border-t border-[#1e2a40] font-mono text-[10px] text-slate-600 tracking-wide">
                  <span>{ev.date}</span>
                  <span className="text-slate-800">·</span>
                  <span>{ev.dur}</span>
                  <span className="text-slate-800">·</span>
                  <span>{ev.people}</span>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={150}>
          <div className="text-center mt-12">
            <p className="font-mono text-xs text-slate-600 mb-5 tracking-widest">
              Showing {filtered.length} of 350+ events · Full programme releases December 2025
            </p>
            <button className="btn-outline">View Full Programme</button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
