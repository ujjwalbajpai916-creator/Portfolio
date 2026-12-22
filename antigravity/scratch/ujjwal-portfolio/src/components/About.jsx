import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, GraduationCap, Target, Sparkles, Award, 
  Code, Terminal, CheckCircle2, MapPin, Calendar, 
  ExternalLink, HeartHandshake, Compass
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { sounds } from '../utils/sound';

export default function About() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Biography', icon: User },
    { id: 'goals', label: 'Career Vision', icon: Target },
    { id: 'education', label: 'Academic Standing', icon: GraduationCap },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 md:px-8 relative">
      {/* Background accents */}
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISCOVER MY STORY</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Engineering With <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Purpose</span> &amp; Precision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base"
          >
            Combining algorithmic discipline, enterprise backend architecture, and high-performance interactive interfaces.
          </motion.p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cyber Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500" />
              
              <div className="relative rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
                {/* Visual Avatar / Holographic Portrait Placeholder */}
                <div className="relative w-full aspect-square max-h-[300px] rounded-2xl overflow-hidden mb-6 bg-gradient-to-b from-slate-800 via-slate-900 to-dark-950 flex flex-col items-center justify-center border border-slate-700/60 shadow-inner group-hover:border-cyan-500/40 transition-colors">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Cyber Avatar Iconography */}
                  <div className="relative z-10 w-28 h-28 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px] shadow-[0_0_30px_rgba(56,189,248,0.4)]">
                    <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-4xl">
                      👨‍💻
                    </div>
                  </div>
                  
                  <div className="mt-4 text-center z-10">
                    <div className="font-bold text-white text-lg">{personalInfo.name}</div>
                    <div className="text-xs font-mono text-cyan-400">Class of 2028 • CSE</div>
                  </div>

                  {/* Corner cyber ticks */}
                  <div className="absolute top-3 left-3 text-[10px] font-mono text-slate-500">SYS_ID: UB-916</div>
                  <div className="absolute bottom-3 right-3 text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    ONLINE
                  </div>
                </div>

                {/* Quick Info List */}
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 border border-slate-800">
                    <span className="text-slate-400 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-cyan-400" /> Institution:
                    </span>
                    <span className="text-white font-semibold text-right">ITM Gwalior</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 border border-slate-800">
                    <span className="text-slate-400 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-purple-400" /> Expected Grad:
                    </span>
                    <span className="text-cyan-300 font-semibold">2028</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 border border-slate-800">
                    <span className="text-slate-400 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-rose-400" /> Location:
                    </span>
                    <span className="text-slate-200">Gwalior, MP, India</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Tabbed Bio & Animated Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Interactive Tab Switcher */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      sounds.playClick();
                      setActiveTab(tab.id);
                    }}
                    onMouseEnter={() => sounds.playHover()}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Panes */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 backdrop-blur-xl shadow-xl min-h-[220px]">
              {activeTab === 'overview' && (
                <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                  <p>{personalInfo.aboutDetailed}</p>
                  <p className="text-slate-400 text-sm">
                    I believe great software is born at the confluence of mathematical elegance, resilient server architectures, and delightful human-computer interactions. Whether constructing airline booking microservices or crafting responsive web experiences, I prioritize maintainable, clean code.
                  </p>
                  
                  {/* Interests Tags */}
                  <div className="pt-2">
                    <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">Core Technical Interests:</div>
                    <div className="flex flex-wrap gap-2">
                      {personalInfo.interests.map((interest) => (
                        <span key={interest} className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-slate-300 hover:border-cyan-400/40 transition-colors">
                          ⚡ {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'goals' && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center shrink-0 mt-1">
                      <Target className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">Long-Term Career Ambition</h4>
                      <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                        {personalInfo.careerGoal}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-mono text-slate-400">KEY FOCUS AREAS FOR 2024-2028:</div>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Mastering Java Enterprise frameworks (Spring Boot 3, Spring Security, Microservices)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Solving 500+ algorithmic challenges spanning dynamic programming, graphs & trees</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Architecting full stack applications with real-time streaming and cloud native CI/CD</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Contributing to impactful open-source Java & JavaScript ecosystems</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h4 className="font-bold text-white text-base">{personalInfo.degree}</h4>
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                        2024 – 2028
                      </span>
                    </div>
                    <div className="text-cyan-400 text-sm mt-1">{personalInfo.college}</div>
                    <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                      Enrolled in the intensive Computer Science Engineering undergraduate curriculum covering Data Structures, Algorithms, Object-Oriented Software Design, Operating Systems, Computer Architecture, and Relational Databases.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono text-slate-300">
                    <div className="p-3 rounded-xl bg-slate-800/30 border border-slate-800 flex items-center gap-2">
                      <span className="text-cyan-400">✓</span> OOP &amp; System Modeling
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/30 border border-slate-800 flex items-center gap-2">
                      <span className="text-cyan-400">✓</span> Database Architecture
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/30 border border-slate-800 flex items-center gap-2">
                      <span className="text-cyan-400">✓</span> Algorithmic Complexity
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/30 border border-slate-800 flex items-center gap-2">
                      <span className="text-cyan-400">✓</span> Computer Networks
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Animated Statistics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {personalInfo.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => sounds.playHover()}
                  className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-cyan-500/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-mono group-hover:scale-105 transition-transform origin-left">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-white mt-1">{stat.label}</div>
                  <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{stat.description}</div>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
