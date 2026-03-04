
export type VideoCategory = 'Inicio' | 'Películas' | 'Series' | 'Bíblico' | 'Documentales' | 'Reels' | 'Cursos' | 'Favoritos' | 'Historial' | 'Duvi Video' | 'Notificaciones' | 'Pruebas' | 'Listas';
export type Language = 'es' | 'en' | 'zh';
export type PlayerSize = 'sm' | 'md' | 'lg' | 'full';
export type SoundPack = 'Minimalist' | 'Crystal' | 'Soft Echo' | 'Zen' | 'Modern' | 'Digital' | 'Bubble' | 'Space' | 'Velvet' | 'Classic';
export type AppTheme = 'netflix-red' | 'prime-blue' | 'hbo-purple' | 'spotify-green' | 'light-cinema';

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  category: VideoCategory;
  isOriginal?: boolean;
  folderId?: string | null;
  isPinned?: boolean;
  notes?: string;
  isFavorite?: boolean;
  lastWatchedAt?: number;
}

export interface Folder {
  id: string;
  name: string;
  category: VideoCategory;
  color?: string;
}

export interface Playlist {
  id: string;
  name: string;
  url: string;
  type: 'm3u' | 'w3u' | string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: number;
  type: 'info' | 'success' | 'warning';
  read: boolean;
}

export interface NewsItem {
  text: string;
  url: string;
  source: string;
}

export interface AppConfig {
  language: Language;
  playerSize: PlayerSize;
  darkMode: boolean;
  activeTheme: AppTheme;
  autoplay: boolean;
  subtitles: boolean;
  quality: '720p' | '1080p' | '4k';
  accentColor: string;
  notifications: boolean;
  remindersEnabled: boolean;
  tickerEnabled: boolean;
  tickerFeeds: NewsItem[];
  soundsEnabled: boolean;
  soundPack: SoundPack;
  cacheLimit: number;
  parentalControl: boolean;
  keyboardShortcuts: boolean;
  backgroundPlay: boolean;
  dataSaver: boolean;
  analytics: boolean;
  compactUI: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast' | string;
}

export interface LibraryState {
  videos: Video[];
  playlists: Playlist[];
  folders: Folder[];
  config: AppConfig;
  notifications: AppNotification[];
}
