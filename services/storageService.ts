
import { LibraryState, AppConfig } from '../types';

const STORAGE_KEY = 'duvi_stream_os_memory_card';

/* Added missing required properties to satisfy AppConfig interface */
const DEFAULT_CONFIG: AppConfig = {
  language: 'es',
  playerSize: 'full',
  darkMode: true,
  activeTheme: 'netflix-red',
  autoplay: true,
  subtitles: false,
  quality: '1080p',
  accentColor: '#e50914',
  parentalControl: false,
  notifications: true,
  remindersEnabled: true,
  tickerEnabled: true,
  tickerFeeds: [],
  soundsEnabled: true,
  soundPack: 'Minimalist',
  cacheLimit: 500,
  keyboardShortcuts: true,
  backgroundPlay: false,
  dataSaver: false,
  analytics: true,
  compactUI: false,
  animationSpeed: 'normal'
};

export const saveState = (state: Partial<LibraryState>) => {
  const current = getState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...state }));
};

/* Updated getState to ensure playlists and notifications are always returned */
export const getState = (): LibraryState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { videos: [], playlists: [], folders: [], config: DEFAULT_CONFIG, notifications: [] };
  const parsed = JSON.parse(saved);
  return {
    videos: parsed.videos || [],
    playlists: parsed.playlists || [],
    folders: parsed.folders || [],
    config: { ...DEFAULT_CONFIG, ...parsed.config },
    notifications: parsed.notifications || []
  };
};

export const exportJSON = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  const blob = new Blob([data || '{}'], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `duvi_memory_card_${new Date().getTime()}.json`;
  a.click();
};

export const importJSON = (file: File): Promise<void> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        resolve();
      } catch (err) {
        reject(err);
      }
    };
    reader.readAsText(file);
  });
};
