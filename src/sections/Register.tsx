import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { Check, Zap, Star, Crown, ArrowRight } from 'lucide-react';

const TIERS = [
  {
    icon: Zap, name: 'Student Pass',
    price: '₹499', period: '/person',
    desc: 'For IIT Bombay students and competing teams from any college.',
    features: [
      '3-day general access',
      'Participation in any 3 events',
      'Hackathon & competition entry',
      'Welcome kit & ID badge',
      'Meals & refreshments',
      'Discord community access',
    ],
    cta: 'Register as Student',
    variant: 'outline' as const,
    popular: false,
  },
  {
    icon: Star, name: 'General Pass',
    price: '₹1,499', period: '/person',
    desc: 'Full access for professionals, researchers, and enthusiasts.',
    features: [
      'All Student Pass benefits',
      'All keynotes & talk sessions',
      'Workshop access — 6 sessions',
      'Startup Expo VIP access',
      'Speaker networking sessions',
      'Session recordings (90 days)',
      'Priority venue seating',
    ],
    cta: 'Register Now',
    variant: 'primary' as const,
    popular: true,
  },
  {
    icon: Crown, name: 'Visionary Pass',
    price: '₹4,999', period: '/person',
    desc: 'The premier Techfest experience for leaders and innovators.',
    features: [
      'All General Pass benefits',
      'VIP lounge & exclusive dinners',
      'Private speaker meet & greet',
      'VC & investor introductions',
      'Techfest premium merchandise',
      '1:1 mentorship session',
      'Lifetime alumni network',
    ],
    cta: 'Get Visionary Pass',
    variant: 'outline' as const,
    popular: false,
  },
];

export default function Register() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="register" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full bg-blue-600/4 blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="section-header">
            <span className="tag">Register</span>
            <h2 className="font-display font-bold text-white mt-5" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}>
              Claim Your Place<br />
              <span className="text-gradient-blue">at the Table</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mt-4 text-base leading-relaxed">
              Early registration closes September 30th. Over 60% of general passes already claimed.
            </p>
          </div>
        </ScrollReveal>

        {/* Capacity indicator */}
        <ScrollReveal delay={80}>
          <div className="max-w-xs mx-auto mb-14">
            <div className="flex justify-between font-mono text-[10px] text-slate-600 tracking-widest mb-2">
              <span>Capacity Remaining</span>
              <span>38%</span>
            </div>
            <div className="h-1 bg-[#1e2a40] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: '62%', background: 'linear-gradient(90deg, #2563eb, #38bdf8)' }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-4 items-stretch">
          {TIERS.map((tier, i) => (
            <ScrollReveal key={tier.name} delay={i * 110}>
              <div
                className={`relative flex flex-col h-full p-8 border transition-all duration-300 ${
                  tier.popular
                    ? 'border-sky-400/40 bg-[#0a0e1a] shadow-2xl shadow-blue-900/20'
                    : 'border-[#1e2a40] bg-[#03050f] hover:border-sky-400/20'
                } ${hovered === i ? '-translate-y-2' : ''}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {tier.popular && (
                  <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
                )}
                {tier.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="font-mono text-[9px] px-4 py-1.5 tracking-widest uppercase bg-sky-400 text-[#03050f] font-bold">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="w-10 h-10 rounded-sm bg-blue-600/10 border border-blue-600/20 flex items-center justify-center mb-5">
                  <tier.icon size={17} className="text-sky-400" />
                </div>

                <p className="font-mono text-[10px] tracking-widest uppercase text-sky-400/60 mb-1.5">{tier.name}</p>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="font-display font-bold text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>{tier.price}</span>
                  <span className="text-slate-500 text-sm">{tier.period}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-7">{tier.desc}</p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check size={13} className="text-sky-400 flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full flex items-center justify-center gap-2 group/btn ${
                  tier.variant === 'primary' ? 'btn-primary' : 'btn-outline'
                }`}>
                  {tier.cta}
                  <ArrowRight size={13} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={250}>
          <p className="text-center font-mono text-[11px] text-slate-600 mt-9 tracking-widest">
            GST applicable · College teams of 4+ get 25% off · Virtual passes at ₹199
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
