
import React from 'react';
import { Play, Info } from 'lucide-react';
import { Video } from '../types';

interface HeroProps {
  featuredVideo: Video;
  onPlay: () => void;
}

const Hero: React.FC<HeroProps> = ({ featuredVideo, onPlay }) => {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden">
      {/* Visual Placeholder for Auto-play video background */}
      <img 
        src={featuredVideo.thumbnail} 
        alt={featuredVideo.title} 
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
      />
      <div className="absolute inset-0 gradient-overlay" />

      <div className="absolute bottom-32 left-8 max-w-2xl">
        <h2 className="text-6xl font-extrabold mb-4 drop-shadow-lg tracking-tight">
          {featuredVideo.title}
        </h2>
        <p className="text-xl text-gray-300 mb-8 line-clamp-3 leading-relaxed drop-shadow">
          {featuredVideo.description}
        </p>
        <div className="flex gap-4">
          <button 
            onClick={onPlay}
            className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded font-bold hover:bg-gray-200 transition-colors"
          >
            <Play fill="currentColor" /> Reproducir
          </button>
          <button className="flex items-center gap-2 px-8 py-3 bg-gray-500/50 text-white rounded font-bold backdrop-blur-md hover:bg-gray-500/70 transition-colors">
            <Info /> Más información
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
