
import React, { useState, useEffect } from 'react';
import { Video } from '../types';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideshowProps {
  videos: Video[];
  onSelect: (video: Video) => void;
}

const Slideshow: React.FC<SlideshowProps> = ({ videos, onSelect }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % videos.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [videos.length]);

  if (videos.length === 0) return null;

  const current = videos[index];

  return (
    <div className="relative h-[70vh] w-full overflow-hidden group">
      <img 
        src={current.thumbnail} 
        alt={current.title} 
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 transition-all duration-1000 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      
      <div className="absolute bottom-24 left-12 max-w-3xl animate-in slide-in-from-left-12 duration-1000">
        <span className="text-red-600 font-black tracking-[0.3em] uppercase text-xs mb-4 block animate-pulse">Recién Añadido</span>
        <h2 className="text-7xl font-extrabold mb-6 tracking-tighter italic drop-shadow-2xl">
          {current.title}
        </h2>
        <p className="text-xl text-zinc-300 mb-10 line-clamp-2 leading-relaxed font-medium drop-shadow-lg">
          {current.description}
        </p>
        <div className="flex gap-6">
          <button 
            onClick={() => onSelect(current)}
            className="flex items-center gap-3 px-10 py-4 bg-white text-black rounded-2xl font-black hover:bg-zinc-200 transition-all hover:scale-105 shadow-xl"
          >
            <Play fill="currentColor" size={24} /> REPRODUCIR
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 flex gap-4">
        <button onClick={() => setIndex((index - 1 + videos.length) % videos.length)} className="p-3 bg-zinc-900/50 backdrop-blur-md rounded-full hover:bg-red-600 transition-all"><ChevronLeft /></button>
        <button onClick={() => setIndex((index + 1) % videos.length)} className="p-3 bg-zinc-900/50 backdrop-blur-md rounded-full hover:bg-red-600 transition-all"><ChevronRight /></button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800">
         <div 
          className="h-full bg-red-600 transition-all duration-[8000ms] ease-linear" 
          style={{ width: `${((index + 1) / videos.length) * 100}%` }}
         />
      </div>
    </div>
  );
};

export default Slideshow;
