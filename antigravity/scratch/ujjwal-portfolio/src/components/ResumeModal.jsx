import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, ExternalLink, Mail, MapPin, Phone, Github, Linkedin, Briefcase, GraduationCap, Code } from 'lucide-react';
import { personalInfo, skillsData, projectsData, educationData, certificationsData } from '../data/portfolioData';
import { sounds } from '../utils/sound';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  const handleDownload = () => {
    sounds.playClick();
    // Create text-based resume file or trigger download
    const resumeText = `
UJJWAL BAJPAI
${personalInfo.role}
Email: ${personalInfo.email}
Location: ${personalInfo.location}
GitHub: ${personalInfo.github}
LinkedIn: ${personalInfo.linkedin}

--------------------------------------------------
EDUCATION
B.Tech in Computer Science & Engineering (2024 - 2028)
Institute of Technology and Management (ITM), Gwalior

--------------------------------------------------
SKILLS
Languages: Java, C++, Python, JavaScript
Frontend: React.js, Tailwind CSS, HTML5, CSS3
Backend: Spring Boot, Node.js, Express.js
Databases: MySQL, MongoDB
Tools: Git, GitHub, VS Code, Postman

--------------------------------------------------
FEATURED PROJECTS
1. AirFlow – Airline Management System
   Live: https://airflow-fullstack-lupf.onrender.com
   GitHub: https://github.com/ujjwalbajpai916-creator/airflow-fullstack
   - Full stack flight booking, user auth, search & reservation management.

2. Car Rental Portal
   - Dynamic vehicle booking, catalog, admin controls, and relational database.

3. Digital Clock & Productivity Hub
   - 12/24 hour display, Pomodoro focus timer, theme customization.
`;
    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Ujjwal_Bajpai_Resume_2028.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            sounds.playClick();
            onClose();
          }}
          className="fixed inset-0 bg-dark-950/85 backdrop-blur-md"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-400" />
              <span className="font-mono text-sm font-bold text-white tracking-wider">
                RESUME PREVIEW // UJJWAL_BAJPAI.PDF
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                title="Print Document"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <Printer className="w-4 h-4" />
              </button>
              <button
                onClick={handleDownload}
                title="Download Resume Copy"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-md hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
              <button
                onClick={() => {
                  sounds.playClick();
                  onClose();
                }}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Document Body */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-900 text-slate-200">
            
            {/* Resume Header */}
            <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">
                  {personalInfo.name}
                </h1>
                <p className="text-cyan-400 font-mono text-sm mt-1">
                  Java Full Stack Developer • CSE Undergraduate
                </p>
              </div>

              <div className="text-xs font-mono text-slate-300 space-y-1 sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{personalInfo.email}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Github className="w-3.5 h-3.5 text-slate-400" />
                  <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400 underline">
                    github.com/ujjwalbajpai916-creator
                  </a>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                Professional Profile
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {personalInfo.aboutDetailed}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </h2>
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-white text-sm">{personalInfo.degree}</h3>
                    <p className="text-xs text-cyan-300">{personalInfo.college}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400">2024 – 2028</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Relevant Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, Operating Systems.
                </p>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                <Code className="w-4 h-4" />
                <span>Technical Skills</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-800">
                  <span className="font-bold text-white">Programming Languages:</span>
                  <span className="text-slate-300 ml-1">Java, C++, Python, JavaScript</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-800">
                  <span className="font-bold text-white">Frontend Technologies:</span>
                  <span className="text-slate-300 ml-1">React.js, Tailwind CSS, HTML5, CSS3</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-800">
                  <span className="font-bold text-white">Backend &amp; Frameworks:</span>
                  <span className="text-slate-300 ml-1">Spring Boot, Node.js, Express.js, REST APIs</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-800">
                  <span className="font-bold text-white">Databases &amp; Tools:</span>
                  <span className="text-slate-300 ml-1">MySQL, MongoDB, Git, GitHub, VS Code, Postman</span>
                </div>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                <Briefcase className="w-4 h-4" />
                <span>Key Projects</span>
              </h2>

              <div className="space-y-3">
                {projectsData.slice(0, 3).map((proj) => (
                  <div key={proj.id} className="p-4 rounded-xl bg-slate-800/40 border border-slate-800">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <h3 className="font-bold text-white text-sm">{proj.title}</h3>
                      <span className="text-xs font-mono text-cyan-400">{proj.tags.slice(0, 3).join(', ')}</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {proj.description}
                    </p>
                    {proj.liveDemo && (
                      <div className="mt-2 text-[11px] font-mono text-cyan-300 flex items-center gap-1">
                        <span>Live Demo:</span>
                        <a href={proj.liveDemo} target="_blank" rel="noreferrer" className="underline truncate">
                          {proj.liveDemo}
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
