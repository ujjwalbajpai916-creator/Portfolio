import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart, Terminal, Github, Linkedin, Twitter, Mail, Sparkles, Clock } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { sounds } from '../utils/sound';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in Indian Standard Time (IST)
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    sounds.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 px-4 sm:px-6 md:px-8 overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          
          {/* Brand & Tagline */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-mono font-black text-white text-base">
                UB
              </div>
              <div>
                <div className="font-bold text-white tracking-tight">Ujjwal Bajpai</div>
                <div className="text-xs font-mono text-cyan-400">Java Full Stack Developer</div>
              </div>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Crafting high-throughput backend services and reactive, beautiful user experiences.
            </p>
          </div>

          {/* Real-time IST Clock & Location */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '20s' }} />
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Gwalior, India (IST)
              </div>
              <div className="font-mono text-sm font-bold text-white tracking-wider">
                {time || 'Loading time...'}
              </div>
            </div>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            onMouseEnter={() => sounds.playHover()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400/50 text-slate-300 hover:text-white transition-all duration-300 group shadow-lg"
          >
            <span className="text-xs font-mono">Back to Top</span>
            <ArrowUp className="w-4 h-4 text-cyan-400 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <span className="text-cyan-400">React 18</span>
            <span>•</span>
            <span className="text-purple-400">Tailwind CSS</span>
            <span>•</span>
            <span className="text-blue-400">Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
