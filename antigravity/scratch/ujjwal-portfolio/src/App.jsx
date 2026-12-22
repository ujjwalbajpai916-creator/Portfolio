import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import ScrollProgressBar from './components/ScrollProgressBar';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { sounds } from './utils/sound';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  // Sync theme class to document body
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-300 ${
      isDark ? 'bg-dark-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Interactive Loading Screen with percentage counter */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Custom Animated Cursor for Desktop */}
      <CustomCursor />

      {/* 3D Animated Background with Floating Particles */}
      <ParticleBackground isDark={isDark} />

      {/* Cyber Grid Texture Overlay */}
      <div className="fixed inset-0 cyber-grid pointer-events-none opacity-40 z-0" />

      {/* Sticky Glassmorphism Navigation Bar */}
      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        openResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col">
        <Hero openResumeModal={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Education />
        <Contact />
      </main>

      {/* Footer with IST Live Clock and Back-to-Top */}
      <Footer />

      {/* Interactive Resume View & Download Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
