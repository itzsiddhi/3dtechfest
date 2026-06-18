import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';

const DAYS = ['Day 1 — Jan 15', 'Day 2 — Jan 16', 'Day 3 — Jan 17'];

const SCHEDULE = [
  [
    { time: '07:30', title: 'Registration & Inaugural Breakfast',         type: 'general',     venue: 'Main Lawns' },
    { time: '09:00', title: 'Inaugural Ceremony & Lamp Lighting',         type: 'keynote',     venue: 'Main Stage' },
    { time: '10:30', title: 'Dr. Demis Hassabis — Path to AGI',           type: 'keynote',     venue: 'Main Stage' },
    { time: '12:00', title: 'Robowar: Qualifier Rounds',                  type: 'competition', venue: 'Arena' },
    { time: '12:00', title: 'AI & ML Workshop — Session 1',               type: 'workshop',    venue: 'Lab Wing A' },
    { time: '13:30', title: 'Lunch & Campus Tours',                       type: 'general',     venue: 'All Venues' },
    { time: '15:00', title: 'Grand Hackathon Kickoff & Team Formation',   type: 'competition', venue: 'Hack Arena' },
    { time: '16:30', title: 'Prof. Yann LeCun — Beyond LLMs',             type: 'talk',        venue: 'Stage B' },
    { time: '18:30', title: 'Startup Expo Opening & Networking',          type: 'networking',  venue: 'Expo Hall' },
    { time: '21:00', title: 'Cultural Night + Live Performance',          type: 'general',     venue: 'Open Air' },
  ],
  [
    { time: '08:00', title: 'Morning Run & Hack Check-in',                type: 'general',     venue: 'Central Lawn' },
    { time: '09:30', title: 'Sunita Williams — Life in Space',            type: 'keynote',     venue: 'Main Stage' },
    { time: '11:00', title: 'Robowar: Semi-Finals',                       type: 'competition', venue: 'Arena' },
    { time: '11:00', title: 'Eureka! Business Plan — Finals',             type: 'competition', venue: 'Stage A' },
    { time: '11:00', title: 'Robotics Workshop',                          type: 'workshop',    venue: 'Lab Wing B' },
    { time: '14:00', title: 'Space Technology Exhibition Opens',          type: 'general',     venue: 'Expo Dome' },
    { time: '15:30', title: 'Hackathon Final Submissions',                type: 'competition', venue: 'Hack Arena' },
    { time: '16:30', title: 'Dr. Kiran Mazumdar-Shaw — BioTech Future', type: 'talk',         venue: 'Stage B' },
    { time: '18:00', title: 'Hackathon Demos & Judging',                  type: 'competition', venue: 'Main Stage' },
    { time: '20:00', title: 'Eureka! Awards Gala',                        type: 'keynote',     venue: 'Main Stage' },
  ],
  [
    { time: '09:00', title: 'Marc Raibert — Robots That Move Like Life', type: 'keynote',      venue: 'Main Stage' },
    { time: '10:30', title: 'Robowar: Grand Finals',                      type: 'competition', venue: 'Arena' },
    { time: '10:30', title: 'Code Rush Competition',                      type: 'competition', venue: 'Lab Wing A' },
    { time: '12:00', title: 'Dr. Tessy Thomas — DRDO & Defence Tech',   type: 'talk',          venue: 'Stage A' },
    { time: '13:30', title: 'Lunch & Exhibition Wind-Down',               type: 'general',     venue: 'All Venues' },
    { time: '15:00', title: 'Code Rush Awards & Hackathon Prize Night',  type: 'competition',  venue: 'Main Stage' },
    { time: '16:30', title: 'Valedictory Keynote',                        type: 'keynote',     venue: 'Main Stage' },
    { time: '18:00', title: 'All-Events Prize Distribution Ceremony',    type: 'keynote',      venue: 'Main Stage' },
    { time: '19:30', title: 'Closing Concert & Farewell',                 type: 'general',     venue: 'Open Air' },
  ],
];

type EventType = 'keynote' | 'talk' | 'workshop' | 'competition' | 'networking' | 'general';

const TYPE_STYLE: Record<EventType, { row: string; dot: string; pill: string }> = {
  keynote:     { row: 'border-blue-600/25 hover:border-blue-600/50 hover:bg-blue-600/4', dot: 'bg-blue-400 border-blue-400',     pill: 'text-blue-400 bg-blue-400/10 border-blue-400/25' },
  talk:        { row: 'border-sky-400/20 hover:border-sky-400/45 hover:bg-sky-400/3',    dot: 'bg-[#03050f] border-sky-400',     pill: 'text-sky-400 bg-sky-400/10 border-sky-400/25' },
  workshop:    { row: 'border-emerald-500/20 hover:border-emerald-500/40',               dot: 'bg-[#03050f] border-emerald-400', pill: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/25' },
  competition: { row: 'border-violet-500/20 hover:border-violet-500/40',                 dot: 'bg-violet-400 border-violet-400', pill: 'text-violet-400 bg-violet-400/10 border-violet-400/25' },
  networking:  { row: 'border-indigo-500/20 hover:border-indigo-500/40',                 dot: 'bg-[#03050f] border-indigo-400',  pill: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/25' },
  general:     { row: 'border-[#1e2a40] hover:border-slate-600',                         dot: 'bg-[#03050f] border-slate-600',   pill: 'text-slate-500 bg-slate-500/10 border-slate-500/25' },
};

export default function Schedule() {
  const [day, setDay] = useState(0);

  return (
    <section id="schedule" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />

      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="section-header">
            <span className="tag">Schedule</span>
            <h2 className="font-display font-bold text-white mt-5" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              Three Days,<br />
              <span className="text-gradient-blue">Zero Downtime</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mt-4 text-base leading-relaxed">
              Every hour is engineered for maximum impact. Concurrent tracks across stages, labs, and arenas.
            </p>
          </div>
        </ScrollReveal>

        {/* Day tabs */}
        <ScrollReveal delay={100}>
          <div className="flex gap-2 mb-12 overflow-x-auto pb-1">
            {DAYS.map((d, i) => (
              <button
                key={d}
                onClick={() => setDay(i)}
                className={`whitespace-nowrap font-mono text-[11px] tracking-widest uppercase px-6 py-3 border flex-shrink-0 transition-all duration-200 ${
                  day === i
                    ? 'border-sky-400 bg-sky-400/10 text-sky-400'
                    : 'border-[#1e2a40] text-slate-500 hover:border-slate-600 hover:text-slate-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[74px] top-0 bottom-0 w-px timeline-line opacity-12" />

          <div className="space-y-2">
            {SCHEDULE[day].map((item, i) => {
              const s = TYPE_STYLE[item.type as EventType];
              return (
                <ScrollReveal key={`${day}-${i}`} delay={i * 35}>
                  <div className="flex gap-5 group">
                    {/* Time */}
                    <div className="w-14 flex-shrink-0 text-right pt-3.5">
                      <span className="font-mono text-[10px] text-slate-600 group-hover:text-slate-400 transition-colors">{item.time}</span>
                    </div>

                    {/* Dot */}
                    <div className="flex-shrink-0 flex flex-col items-center pt-[18px]">
                      <div className={`w-2.5 h-2.5 rounded-full border-2 flex-shrink-0 transition-transform duration-200 group-hover:scale-150 ${s.dot}`} />
                    </div>

                    {/* Row */}
                    <div className={`flex-1 border rounded-none p-3 transition-all duration-200 ${s.row}`}>
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <span className="text-slate-200 text-sm font-medium leading-snug">{item.title}</span>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`font-mono text-[9px] px-2 py-0.5 border capitalize ${s.pill}`}>{item.type}</span>
                          <span className="font-mono text-[9px] text-slate-700">{item.venue}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
