import React from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, BookOpen, Layout, Server, Layers, 
  Cpu, Award, CheckCircle2, ArrowRight, Sparkles 
} from 'lucide-react';
import { journeyMilestones } from '../data/portfolioData';
import { sounds } from '../utils/sound';

const iconMap = {
  BookOpen,
  Layout,
  Server,
  Layers,
  Cpu,
  Compass,
};

export default function Journey() {
  return (
    <section id="journey" className="py-24 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>EVOLUTION &amp; ROADMAP</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            My Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">Journey</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base"
          >
            From mastering the bedrock of C++ and Java to architecting full stack applications and diving into AI/ML.
          </motion.p>
        </div>

        {/* Central Vertical Timeline */}
        <div className="relative">
          {/* Vertical Glowing Track line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_12px_rgba(56,189,248,0.5)]" />

          <div className="space-y-12">
            {journeyMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const Icon = iconMap[milestone.icon] || Compass;

              return (
                <div
                  key={milestone.phase}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left / Right Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    onMouseEnter={() => sounds.playHover()}
                    className="w-full md:w-[46%] group"
                  >
                    <div className="relative rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 p-6 sm:p-8 backdrop-blur-xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(56,189,248,0.1)]">
                      {/* Top bar with phase number & status */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                          PHASE {milestone.phase}
                        </span>
                        <span
                          className={`text-xs font-mono px-3 py-1 rounded-full border ${
                            milestone.status === 'Completed'
                              ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60'
                              : milestone.status === 'Active & Expanding'
                              ? 'bg-cyan-950/60 text-cyan-300 border-cyan-800/60'
                              : 'bg-purple-950/60 text-purple-300 border-purple-800/60'
                          }`}
                        >
                          {milestone.status}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                        {milestone.title}
                      </h3>

                      <div className="text-xs font-mono text-slate-400 mb-4 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{milestone.period}</span>
                      </div>

                      <p className="text-slate-300 text-sm leading-relaxed mb-5">
                        {milestone.description}
                      </p>

                      {/* Skills Acquired Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
                        {milestone.skillsAcquired.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-slate-300"
                          >
                            #{skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Central Node Badge */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-slate-950 border-2 border-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.6)] items-center justify-center z-20">
                    <Icon className="w-5 h-5 text-cyan-300" />
                  </div>

                  {/* Empty Spacer on other side */}
                  <div className="hidden md:block w-full md:w-[46%]" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
