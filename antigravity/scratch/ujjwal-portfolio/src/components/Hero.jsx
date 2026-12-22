import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Download, Send, Github, Linkedin, Mail, 
  Sparkles, Terminal, Code2, Database, Server, Layers, Cpu 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { sounds } from '../utils/sound';

export default function Hero({ openResumeModal }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = personalInfo.subtitles;

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  const floatingBadges = [
    { name: 'Java', icon: '☕', color: 'from-amber-500/20 to-orange-500/20 text-orange-400 border-amber-500/40', pos: 'top-8 -left-4 sm:-left-8' },
    { name: 'Spring Boot', icon: '🍃', color: 'from-emerald-500/20 to-green-500/20 text-emerald-400 border-emerald-500/40', pos: 'bottom-16 -left-6 sm:-left-12' },
    { name: 'React.js', icon: '⚛️', color: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/40', pos: 'top-12 -right-4 sm:-right-8' },
    { name: 'MySQL / Mongo', icon: '🗄️', color: 'from-blue-500/20 to-indigo-500/20 text-indigo-400 border-indigo-500/40', pos: 'bottom-10 -right-6 sm:-right-10' },
  ];

  const handleScroll = (id) => {
    sounds.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 md:px-8 overflow-hidden">
      {/* Background radial glow spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Headlines & CTA */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.2)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Available for Full Stack Opportunities & Internships</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-2"
          >
            <p className="text-slate-400 font-mono text-sm sm:text-base tracking-wide">
              Hello World, welcome to my universe
            </p>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 animate-shimmer">
                {personalInfo.name}
              </span>
            </h1>
          </motion.div>

          {/* Animated Subtitle / Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 text-xl sm:text-3xl font-bold font-mono min-h-[44px]"
          >
            <span className="text-slate-400">&gt;</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400">
              {displayText}
            </span>
            <span className="w-2.5 h-7 bg-cyan-400 animate-pulse inline-block" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Academic Tag */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400 font-mono"
          >
            <span className="px-3 py-1 rounded-md bg-slate-800/60 border border-slate-700/60 text-slate-300">
              🎓 ITM Gwalior
            </span>
            <span className="px-3 py-1 rounded-md bg-slate-800/60 border border-slate-700/60 text-cyan-300">
              ⚡ CSE Class of 2028
            </span>
            <span className="px-3 py-1 rounded-md bg-slate-800/60 border border-slate-700/60 text-purple-300">
              🚀 Java • Spring • React
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            {/* Explore Work */}
            <button
              onClick={() => handleScroll('projects')}
              onMouseEnter={() => sounds.playHover()}
              className="group relative px-6 py-3.5 rounded-xl font-semibold text-sm text-white overflow-hidden shadow-[0_0_25px_rgba(56,189,248,0.35)] transition-all duration-300 hover:shadow-[0_0_35px_rgba(56,189,248,0.55)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 transition-all duration-300 group-hover:opacity-90" />
              <div className="relative flex items-center gap-2">
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>

            {/* Download Resume */}
            <button
              onClick={() => {
                sounds.playClick();
                openResumeModal();
              }}
              onMouseEnter={() => sounds.playHover()}
              className="px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/80 border border-slate-700/80 hover:border-cyan-400/60 hover:text-cyan-300 hover:bg-slate-800/80 transition-all duration-300 flex items-center gap-2 backdrop-blur-md shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </button>

            {/* Contact Me */}
            <button
              onClick={() => handleScroll('contact')}
              onMouseEnter={() => sounds.playHover()}
              className="px-5 py-3.5 rounded-xl font-medium text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-2 hover:bg-white/5"
            >
              <Send className="w-4 h-4 text-purple-400" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-4 pt-4 text-slate-400"
          >
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Connect:</span>
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="w-9 h-9 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center hover:text-cyan-400 hover:border-cyan-400/40 hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="w-9 h-9 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center hover:text-blue-400 hover:border-blue-400/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="w-9 h-9 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center hover:text-purple-400 hover:border-purple-400/40 hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] transition-all"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Cyber Holographic Visual & Floating Tech Badges */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          
          {/* Floating Technology Badges with smooth bobbing */}
          {floatingBadges.map((badge, idx) => (
            <motion.div
              key={badge.name}
              animate={{
                y: [0, idx % 2 === 0 ? -12 : 12, 0],
              }}
              transition={{
                duration: 4 + idx * 0.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute z-30 px-3.5 py-1.5 rounded-xl border backdrop-blur-xl bg-slate-900/80 shadow-2xl flex items-center gap-2 text-xs font-mono font-semibold ${badge.color} ${badge.pos}`}
            >
              <span className="text-sm">{badge.icon}</span>
              <span>{badge.name}</span>
            </motion.div>
          ))}

          {/* Central Interactive Terminal Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="w-full max-w-md relative"
          >
            {/* Glowing border envelope */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 opacity-40 blur-xl animate-pulse-slow" />
            
            <div className="relative rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-2xl">
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>UjjwalDev.java</span>
                </div>
                <div className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40">
                  JDK 21
                </div>
              </div>

              {/* Terminal Code Body */}
              <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-300 overflow-x-auto space-y-1">
                <div><span className="text-purple-400">package</span> com.ujjwal.developer;</div>
                <div className="text-slate-600">// Aspiring Java Full Stack Engineer</div>
                <div>
                  <span className="text-cyan-400">public class</span> <span className="text-amber-300">UjjwalBajpai</span> <span className="text-cyan-400">implements</span> <span className="text-emerald-400">FullStackEngineer</span> &#123;
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">private final</span> String status = <span className="text-emerald-300">"CSE @ ITM Gwalior '28"</span>;
                </div>
                <div className="pl-4">
                  <span className="text-purple-400">private</span> List&lt;String&gt; coreStack = List.of(
                </div>
                <div className="pl-8 text-cyan-300">
                  "Java", "Spring Boot", "React.js", "MySQL", "Node.js"
                </div>
                <div className="pl-4">&#41;;</div>
                <div className="pl-4">
                  <span className="text-purple-400">public void</span> <span className="text-blue-400">buildSolutions</span>&#40;&#41; &#123;
                </div>
                <div className="pl-8 text-amber-200">
                  System.out.println(<span className="text-emerald-300">"Writing scalable, high-performance code..."</span>);
                </div>
                <div className="pl-4">&#125;</div>
                <div>&#125;</div>
              </div>

              {/* Terminal Status Footer */}
              <div className="px-4 py-2.5 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Build: PASSING</span>
                </div>
                <div className="text-slate-500">UTF-8 • Unix (LF)</div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
