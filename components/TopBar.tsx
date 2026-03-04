
import React, { useState, useEffect } from 'react';
import { Moon, Sun, Maximize, Settings, Search, Bell, Edit3, Minimize, Trash2, CheckCircle, Newspaper } from 'lucide-react';
import { AppNotification, NewsItem } from '../types';

interface TopBarProps {
  darkMode: boolean;
  isEditMode: boolean;
  tickerEnabled: boolean;
  tickerFeeds: NewsItem[];
  notifications: AppNotification[];
  onToggleEditMode: () => void;
  onToggleDark: () => void;
  onOpenSettings: () => void;
  onOpenNotifications: () => void;
  onClearNotifications: () => void;
  onPlaySound: () => void;
  onSearch: (q: string) => void;
}

const TopBar: React.FC<TopBarProps> = ({ 
  darkMode, isEditMode, tickerEnabled, tickerFeeds, notifications,
  onToggleEditMode, onToggleDark, onOpenSettings, onOpenNotifications, onClearNotifications, onPlaySound, onSearch
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  return (
    <div className={`fixed top-0 right-0 left-0 h-16 ${darkMode ? 'bg-black/95 border-white/5' : 'bg-white/95 border-black/5'} backdrop-blur-3xl z-40 flex flex-col border-b shadow-2xl`}>
      {tickerEnabled && tickerFeeds.length > 0 && (
        <div className="h-6 bg-[var(--accent)]/10 border-b border-[var(--accent)]/20 overflow-hidden flex items-center relative group">
          <div className="absolute left-0 top-0 bottom-0 px-3 bg-[var(--accent)] z-20 flex items-center gap-1 shadow-[5px_0_15px_rgba(0,0,0,0.5)]">
             <Newspaper size={10} className="text-white animate-pulse" />
             <span className="text-[8px] font-black text-white uppercase tracking-tighter">DUVI TRENDS</span>
          </div>
          <div className="whitespace-nowrap flex animate-[ticker_120s_linear_infinite] px-4 gap-24 group-hover:[animation-play-state:paused]">
            {[...tickerFeeds, ...tickerFeeds, ...tickerFeeds].map((news, idx) => (
              <a 
                key={`${news.url}-${idx}`} 
                href={news.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:text-[var(--accent)] transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <span className="text-[var(--accent)] font-bold">[{news.source}]</span> {news.text}
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 flex items-center justify-between px-8">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-hover:text-[var(--accent)]" size={16} />
            <input 
              type="text" 
              placeholder="Búsqueda por título, autor o frase..." 
              onFocus={onPlaySound} 
              onChange={(e) => onSearch(e.target.value)}
              className="bg-zinc-800/50 border-none rounded-full pl-10 pr-4 py-1.5 text-xs w-80 focus:ring-1 focus:ring-[var(--accent)] transition-all placeholder:text-zinc-600 outline-none" 
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={() => { onToggleEditMode(); onPlaySound(); }} className={`flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black transition-all uppercase tracking-widest ${isEditMode ? 'bg-[var(--accent)] text-white shadow-lg scale-105' : 'bg-zinc-800 text-zinc-500 hover:text-white'}`}>
            <Edit3 size={14} />{isEditMode ? 'MODO EDICIÓN ON' : 'EDITAR BIBLIOTECA'}
          </button>
          <button onClick={() => { onToggleDark(); onPlaySound(); }} className={`transition-all hover:scale-110 p-2 rounded-full hover:bg-zinc-800 ${darkMode ? 'text-zinc-500' : 'text-amber-400'}`}>
            {darkMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button onClick={() => { onOpenNotifications(); onPlaySound(); }} className="text-gray-400 hover:text-[var(--accent)] transition-all relative p-2 rounded-full hover:bg-zinc-800">
             <Bell size={18} />
             {notifications.length > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[var(--accent)] rounded-full animate-pulse ring-2 ring-black"></span>}
          </button>
          <button onClick={() => { onOpenSettings(); onPlaySound(); }} className="p-2 bg-zinc-800/50 rounded-full hover:bg-zinc-700 transition-all hover:rotate-90"><Settings size={18} /></button>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
};

export default TopBar;
