import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Cpu, Wifi } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-editorial-black text-muted-gray font-sans selection:bg-primary/30 p-4 md:p-12 border-[12px] border-[#1a1a1a]">
      {/* Editorial Header */}
      <header className="flex justify-between items-end mb-16 border-b border-primary/20 pb-8">
        <div className="flex flex-col">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-7xl md:text-8xl font-black tracking-tighter leading-none italic text-primary"
          >
            NEON<br />SYNTH
          </motion.h1>
          <p className="text-xs tracking-[0.3em] uppercase mt-4 text-secondary font-bold">
            High Frequency Simulation v.1.04
          </p>
        </div>
        <div className="hidden md:flex flex-col items-end">
          <div className="text-[120px] font-black leading-none tracking-tighter text-white opacity-5 select-none pointer-events-none">01</div>
          <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-primary">Game Session Active</div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <main className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Section: Library/Music */}
        <section className="md:col-span-3 flex flex-col justify-between order-2 md:order-1">
          <MusicPlayer />
        </section>

        {/* Center Section: Core Simulation (Game) */}
        <section className="md:col-span-6 flex items-center justify-center order-1 md:order-2">
          <SnakeGame />
        </section>

        {/* Right Section: Registry/Telemetry */}
        <section className="md:col-span-3 flex flex-col items-end gap-12 order-3">
          <div className="text-right">
            <h2 className="text-xs uppercase tracking-[0.4em] text-secondary mb-4 font-bold border-r-2 border-secondary pr-4">Registry</h2>
            <div className="space-y-6">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono opacity-40 uppercase mb-1">Hi-Score_Record</span>
                <span className="text-3xl font-black italic tracking-tighter">1,204</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-mono opacity-40 uppercase mb-1">Session_Protocol</span>
                <span className="text-primary font-mono text-[10px]">LOCKED_STEADY</span>
              </div>
            </div>
          </div>

          <div className="w-full mt-auto">
            <h2 className="text-xs uppercase tracking-[0.3em] text-secondary mb-6 border-r-2 border-secondary pr-4 text-right font-bold">Telemetry</h2>
            <div className="space-y-4 font-mono text-[10px] opacity-60">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>SIGNAL STRENGTH</span>
                <span className="text-primary">98.4%</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>NEURAL LOAD</span>
                <span className="text-primary">LOW</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>SYNC PULSE</span>
                <span className="text-primary">128 BPM</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-right text-[9px] leading-relaxed opacity-20 uppercase tracking-[0.2em] max-w-[200px]">
            Designed for high-fidelity audio extraction and recreational logic loops. All algorithms strictly proprietary. © 2024 NEON_SYNTH
          </div>
        </section>
      </main>

      {/* Screen Effects Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
