import { Twitter, Instagram, Linkedin, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const FESTIVAL_LINKS = ['About Techfest', 'Events', 'Speakers', 'Schedule', 'Robowar', 'Eureka!', 'Hackathon'];
const RESOURCE_LINKS = ['Register', 'Team Formation', 'FAQs', 'Brochure PDF', 'Sponsorship', 'Press Kit'];
const SOCIAL = [Twitter, Instagram, Linkedin, Youtube, Facebook];
const LEGAL  = ['Privacy Policy', 'Terms of Use', 'Code of Conduct'];

export default function Footer() {
  return (
    <footer className="relative bg-[#03050f] border-t border-[#1e2a40] overflow-hidden">
      <div className="divider absolute top-0 left-0 right-0" />
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid md:grid-cols-12 gap-12 mb-12">

          {/* Brand */}
          <div className="md:col-span-4">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col items-start mb-5">
              <span className="font-display font-bold text-white leading-none" style={{ fontSize: '1.8rem', letterSpacing: '0.1em' }}>
                TECH<span className="text-sky-400">FEST</span>
                <span className="text-sky-400/40 text-base ml-1">'26</span>
              </span>
              <span className="font-mono text-[9px] tracking-[0.3em] text-slate-600 uppercase leading-none mt-1">IIT Bombay · Since 1998</span>
            </button>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              Asia's largest science and technology festival. Three days of events that have launched careers, startups, and ideas that changed the world.
            </p>
            <div className="flex items-center gap-2">
              {SOCIAL.map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 border border-[#1e2a40] flex items-center justify-center text-slate-600 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200"
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Festival links */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-5">Festival</h4>
            <ul className="space-y-2.5">
              {FESTIVAL_LINKS.map((l) => (
                <li key={l}>
                  <button className="text-slate-500 text-sm hover:text-sky-400 transition-colors duration-200">{l}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-5">Resources</h4>
            <ul className="space-y-2.5">
              {RESOURCE_LINKS.map((l) => (
                <li key={l}>
                  <button className="text-slate-500 text-sm hover:text-sky-400 transition-colors duration-200">{l}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-sm text-slate-500">
                <MapPin size={13} className="text-sky-400/50 mt-0.5 flex-shrink-0" />
                <span>IIT Bombay, Powai, Mumbai — 400076, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Mail size={13} className="text-sky-400/50 flex-shrink-0" />
                <span className="hover:text-sky-400 cursor-pointer transition-colors">info@techfest.org</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-500">
                <Phone size={13} className="text-sky-400/50 flex-shrink-0" />
                <span>+91 22 2576 7070</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="bg-[#0a0e1a] border border-[#1e2a40] p-4">
              <p className="font-mono text-[10px] text-slate-500 tracking-widest uppercase mb-3">Stay Updated</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 bg-[#03050f] border border-[#1e2a40] px-3 py-2.5 text-xs text-white placeholder-slate-700 outline-none focus:border-sky-400/40 transition-colors font-mono"
                />
                <button className="btn-primary px-4 py-2.5 text-[10px] whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e2a40] pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-slate-700 tracking-widest">
            © 2026 Techfest, IIT Bombay. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL.map((l) => (
              <button key={l} className="font-mono text-[10px] text-slate-700 hover:text-slate-400 transition-colors uppercase tracking-widest">
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
