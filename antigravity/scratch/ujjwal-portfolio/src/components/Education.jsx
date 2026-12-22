import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, ExternalLink, Calendar, MapPin, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';
import { sounds } from '../utils/sound';

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 md:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-400 text-xs font-mono"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION &amp; CREDENTIALS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Education &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">Certifications</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-400 text-sm sm:text-base"
          >
            Forming strong computer science rigor at ITM Gwalior and validating skills through industry benchmarks.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Education Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span>Academic Degrees</span>
            </div>

            <div className="space-y-6">
              {educationData.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => sounds.playHover()}
                  className="relative p-6 sm:p-7 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 backdrop-blur-xl shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {edu.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{edu.duration}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h3>

                  <div className="text-sm font-semibold text-cyan-400 mt-1 mb-3">
                    {edu.institution}
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {edu.description}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    {edu.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-2">
              <Award className="w-5 h-5 text-purple-400" />
              <span>Certifications &amp; Credentials</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onMouseEnter={() => sounds.playHover()}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 backdrop-blur-xl shadow-xl flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                        <Award className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">{cert.date}</span>
                    </div>

                    <h4 className="font-bold text-white text-sm group-hover:text-purple-300 transition-colors">
                      {cert.title}
                    </h4>

                    <div className="text-xs text-slate-400 mt-1">
                      {cert.issuer}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {cert.skills.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-500">{cert.credentialId}</span>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sounds.playClick()}
                      className="text-xs font-mono text-purple-400 hover:text-purple-300 flex items-center gap-1"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
