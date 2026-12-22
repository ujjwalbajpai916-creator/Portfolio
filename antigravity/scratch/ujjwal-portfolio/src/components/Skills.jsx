import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Terminal, FileCode, Atom, Palette, 
  Layout, Layers, Server, Cpu, Database, 
  HardDrive, GitBranch, Github, Laptop, Send, 
  Sparkles, Zap, Coffee
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { sounds } from '../utils/sound';

const iconMap = {
  Coffee,
  Terminal,
  Code2,
  FileCode,
  Atom,
  Palette,
  Layout,
  Layers,
  Cpu,
  Server,
  Zap,
  Database,
  HardDrive,
  GitBranch,
  Github,
  Laptop,
  Send,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Programming', 'Frontend', 'Backend', 'Database', 'Tools & DevOps'];

  // Flattened or filtered skills list
  const filteredSkills = skillsData
    .filter((cat) => selectedCategory === 'All' || cat.category === selectedCategory)
    .flatMap((cat) => cat.skills.map((s) => ({ ...s, category: cat.category })));

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>ARSENAL &amp; CAPABILITIES</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">Skills &amp; Mastery</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base"
          >
            A high-performance toolkit honed through real-world full stack projects, algorithmic rigor, and software design principles.
          </motion.p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={() => sounds.playHover()}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-105'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid in Glassmorphism Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => {
              const IconComponent = iconMap[skill.icon] || Code2;
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  onMouseEnter={() => sounds.playHover()}
                  className="group relative rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/40 p-5 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(56,189,248,0.12)]"
                >
                  {/* Subtle top corner gradient highlight */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${skill.color} opacity-10 rounded-bl-full group-hover:opacity-20 transition-opacity pointer-events-none`} />

                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${skill.color} p-[1.5px] shadow-md group-hover:scale-110 transition-transform`}>
                        <div className="w-full h-full bg-slate-950/90 rounded-[10px] flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h3>
                        <div className="text-[11px] font-mono text-slate-400">
                          {skill.category}
                        </div>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Experience Tag */}
                  <div className="text-xs text-slate-300 font-mono mb-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>{skill.experience}</span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="relative w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                    >
                      {/* Shimmer light sweep */}
                      <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Core Stack Summary Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">End-to-End Enterprise Software Stack</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                From relational schema modeling in MySQL to Spring Boot microservices, REST APIs, and responsive React frontend components.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-amber-300 border border-slate-700">Java + Spring</span>
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-cyan-300 border border-slate-700">React + Vite</span>
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-blue-300 border border-slate-700">MySQL + Mongo</span>
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-purple-300 border border-slate-700">Tailwind + Motion</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
