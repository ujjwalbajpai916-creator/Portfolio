import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, Sparkles } from 'lucide-react';
import { sounds } from '../utils/sound';

export default function ProjectCard({ project, onSelectProject }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation between -10deg and +10deg
    const rX = ((y - rect.height / 2) / (rect.height / 2)) * -9;
    const rY = ((x - rect.width / 2) / (rect.width / 2)) * 9;

    setRotateX(rX);
    setRotateY(rY);

    // Calculate glare percentage
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    sounds.playHover();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${
          isHovered ? 'scale3d(1.02, 1.02, 1.02)' : 'scale3d(1, 1, 1)'
        }`,
        transition: isHovered
          ? 'transform 0.1s ease-out'
          : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
      className="group relative rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 backdrop-blur-xl shadow-xl overflow-hidden flex flex-col h-full transform-gpu"
    >
      {/* Dynamic 3D Glare effect */}
      {isHovered && (
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 240px at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.12), transparent 80%)`,
          }}
        />
      )}

      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-lg backdrop-blur-md">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span>FEATURED</span>
        </div>
      )}

      {/* Project Image & Overlay */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden shrink-0 bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

        {/* Hover Quick Action to Open Deep Dive Modal */}
        <div className="absolute inset-0 bg-dark-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
          <button
            onClick={() => {
              sounds.playClick();
              onSelectProject(project);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white text-dark-950 hover:bg-cyan-300 transition-colors shadow-lg"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Architecture View</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
        <div>
          {/* Category & Title */}
          <div className="flex items-center justify-between text-xs font-mono text-cyan-400 mb-1">
            <span>{project.category}</span>
          </div>

          <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
            {project.title}
          </h3>

          <p className="text-slate-300 text-xs sm:text-sm mt-2 line-clamp-3 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-800/80 border border-slate-700/60 text-slate-300"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-800 text-slate-400">
                +{project.tags.length - 4} more
              </span>
            )}
          </div>

          {/* Action Links */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    sounds.playClick();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 transition-colors"
                  title="Launch Live Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    sounds.playClick();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
                  title="View Repository"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Code</span>
                </a>
              )}
            </div>

            {/* Quick Details Trigger */}
            <button
              onClick={() => {
                sounds.playClick();
                onSelectProject(project);
              }}
              className="text-xs text-slate-400 hover:text-cyan-400 font-mono transition-colors flex items-center gap-1"
            >
              <span>Details</span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
