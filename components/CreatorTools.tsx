
import React, { useState } from 'react';
import { Scissors, Sliders, Wand2, Check } from 'lucide-react';

const CreatorTools: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('none');

  const filters = [
    { name: 'None', class: 'grayscale-0' },
    { name: 'Cinematic', class: 'sepia contrast-125' },
    { name: 'Neo-Noir', class: 'grayscale brightness-75 contrast-150' },
    { name: 'Dreamy', class: 'hue-rotate-90 saturate-200' }
  ];

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 bg-black/60 backdrop-blur-2xl border border-blue-500/30 p-4 rounded-3xl neon-border-blue animate-in fade-in slide-in-from-bottom-10">
      <div className="flex items-center gap-2 pr-6 border-r border-gray-700">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Wand2 size={20} />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase text-blue-400">CREATOR MODE</p>
          <p className="text-sm font-bold">Duvi Original Edits</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Sliders size={18} className="text-gray-400" />
          <div className="flex gap-2">
            {filters.map(f => (
              <button 
                key={f.name}
                onClick={() => setActiveFilter(f.name)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  activeFilter === f.name ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm transition-colors">
          <Scissors size={18} /> Trim
        </button>

        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-xl text-sm font-bold transition-colors">
          <Check size={18} /> Apply
        </button>
      </div>
    </div>
  );
};

export default CreatorTools;
