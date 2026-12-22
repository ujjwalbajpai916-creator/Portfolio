import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, CheckCircle2 } from 'lucide-react';

const logs = [
  "Initializing JVM 21 Core Runtime...",
  "Loading Spring Boot Context & REST Pipelines...",
  "Mounting React 18 Fiber & Virtual DOM...",
  "Syncing MySQL & MongoDB Data Schemas...",
  "Calibrating 3D Particle Space & Shaders...",
  "Welcome to Ujjwal Bajpai's Workspace."
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 450);
          return 100;
        }
        // Organic acceleration
        const increment = Math.floor(Math.random() * 8) + 3;
        const next = Math.min(prev + increment, 100);
        
        // Update logs based on progress threshold
        const step = Math.floor((next / 100) * logs.length);
        if (step < logs.length) setLogIndex(step);

        return next;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[1000] bg-dark-950 flex flex-col items-center justify-center p-6 select-none"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -40, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
      >
        {/* Ambient background glow */}
        <div className="absolute w-[450px] h-[450px] bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          {/* Logo / Badge */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-bold tracking-wider font-mono text-sm flex items-center gap-2">
                  <span>UB.DEV_SYSTEMS</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <div className="text-xs text-slate-400 font-mono">Ujjwal Bajpai • Full Stack</div>
              </div>
            </div>
            <div className="font-mono text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              {progress}%
            </div>
          </div>

          {/* Progress track */}
          <div className="relative w-full h-2 bg-slate-800/80 rounded-full overflow-hidden mb-6 border border-slate-700/50 backdrop-blur-sm">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full shadow-[0_0_15px_#38bdf8]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          {/* Console diagnostic stream */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-md font-mono text-xs text-slate-300 shadow-xl min-h-[90px] flex flex-col justify-center">
            <div className="flex items-center gap-2 text-cyan-400 mb-1">
              <Cpu className="w-3.5 h-3.5 animate-spin" />
              <span className="text-[11px] uppercase tracking-wider">System Initialization</span>
            </div>
            <div className="flex items-center gap-2 text-slate-200">
              <span className="text-purple-400">&gt;</span>
              <span>{logs[logIndex]}</span>
              {progress === 100 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-auto" />}
            </div>
          </div>

          {/* Skip button */}
          <div className="text-center mt-6">
            <button
              onClick={onComplete}
              className="text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-widest px-3 py-1 rounded border border-transparent hover:border-slate-800"
            >
              [ Skip Sequence ]
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
