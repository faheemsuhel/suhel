import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'AI Synthesizer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Digital Rain',
    artist: 'Neural Network',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/400/400'
  },
  {
    id: '3',
    title: 'Cyber Pulse',
    artist: 'Deep Learning',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/400/400'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="flex flex-col gap-8 p-8 bg-[#111] border-l-4 border-primary rounded-none shadow-none w-full max-w-md">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex flex-col">
        <h2 className="text-xs uppercase tracking-widest text-secondary mb-6 border-l-2 border-secondary pl-3">Neural Stream</h2>
        
        <div className="flex flex-col gap-6">
          {DUMMY_TRACKS.map((track, idx) => (
            <motion.div 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`group cursor-pointer transition-opacity ${idx === currentTrackIndex ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}
            >
              <p className={`text-[10px] font-mono mb-1 ${idx === currentTrackIndex ? 'text-primary' : 'text-white/40'}`}>
                0{idx + 1}. {idx === currentTrackIndex ? 'ACTIVE' : 'PENDING'}
              </p>
              <p className="text-lg font-black leading-tight tracking-tight uppercase">
                {track.title}
              </p>
              <p className="text-[10px] opacity-60 italic font-serif">
                {track.artist}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-white/5">
        {/* Progress Bar */}
        <div className="h-1 bg-[#222] w-full rounded-full overflow-hidden mb-2">
          <motion.div 
            className="h-full bg-primary"
            animate={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/40 mb-6">
          <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00:00'}</span>
          <span>{audioRef.current && audioRef.current.duration ? Math.floor(audioRef.current.duration / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '03:45'}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-around">
          <button 
            onClick={skipBack}
            className="text-primary opacity-50 hover:opacity-100 transition-opacity"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-black transition-transform hover:scale-110 active:scale-95"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-0.5" />}
          </button>

          <button 
            onClick={skipForward}
            className="text-primary opacity-50 hover:opacity-100 transition-opacity"
          >
            <SkipForward size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
