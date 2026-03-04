
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import VideoRow from './components/VideoRow';
import MasterPlayer from './components/MasterPlayer';
import AddContentModal from './components/AddContentModal';
import MediaConcierge from './components/MediaConcierge';
import SettingsModal from './components/SettingsModal';
import Slideshow from './components/Slideshow';
import { Video, VideoCategory, LibraryState, Folder as FolderType, Playlist, AppNotification, AppTheme, NewsItem } from './types';
import { getState, saveState, importJSON } from './services/storageService';
import { soundService } from './services/soundService';
import { getAgenticNews } from './services/geminiService';
import { Trash2, Bell, CheckCircle } from 'lucide-react';

const INITIAL_VIDEOS: Video[] = [
  { 
    id: 'jose-rey-suenos', 
    title: 'José: El Rey de los Sueños', 
    description: 'Género: Bíblico / Animación. La historia de José y su túnica de colores, su traición y su ascenso en Egipto.', 
    url: 'https://youtu.be/mF80vF1P46Q?si=xX3h4L7xYf8d1Z1u', 
    thumbnail: 'https://img.youtube.com/vi/mF80vF1P46Q/maxresdefault.jpg', 
    category: 'Bíblico',
    isPinned: true 
  },
  { 
    id: 'saint-seiya-12', 
    title: 'Saint Seiya: Saga de las 12 Casas', 
    description: 'Género: Anime / Épico. Los caballeros de bronce deben atravesar las 12 casas del zodiaco para salvar a Saori.', 
    url: 'https://youtu.be/EL39xMiMoos?si=RqhknUsa8qZ2taAw', 
    thumbnail: 'https://img.youtube.com/vi/EL39xMiMoos/maxresdefault.jpg', 
    category: 'Series' 
  },
  { 
    id: 'trilogia-infantil', 
    title: 'Trilogía Infantil - Clásicos de Oro', 
    description: 'Género: Infantil. Colección de historias animadas y canciones para los más pequeños de la casa.', 
    url: 'https://youtu.be/zG6lcw3h6fs?feature=shared', 
    thumbnail: 'https://img.youtube.com/vi/zG6lcw3h6fs/maxresdefault.jpg', 
    category: 'Películas' 
  },
  { 
    id: 'jesus-mesias', 
    title: 'Jesús declara que es el Mesías', 
    description: 'Género: Bíblico. Momento histórico y espiritual donde Jesús revela su identidad.', 
    url: 'https://youtu.be/vAjZIYimbjU?si=xZocMofOjMvDCDDi', 
    thumbnail: 'https://img.youtube.com/vi/vAjZIYimbjU/maxresdefault.jpg', 
    category: 'Bíblico' 
  },
  { 
    id: 'tiempo-pantallas', 
    title: 'Control de tiempo en pantallas', 
    description: 'Género: Documentales / Educación. Cómo gestionar el uso de dispositivos en la infancia moderna.', 
    url: 'https://youtu.be/JopcfwXB3B8?si=BwuFxZLP24XXzq_R', 
    thumbnail: 'https://img.youtube.com/vi/JopcfwXB3B8/maxresdefault.jpg', 
    category: 'Documentales' 
  },
  { 
    id: 'chino-mandarin-full', 
    title: 'Curso Completo Chino Mandarín', 
    description: 'Género: Cursos. Domina las bases del idioma más hablado del mundo desde cero.', 
    url: 'https://youtu.be/Qo3iO4JB1ps?si=p7cEc9a5cwY4S0uO', 
    thumbnail: 'https://img.youtube.com/vi/Qo3iO4JB1ps/maxresdefault.jpg', 
    category: 'Cursos' 
  },
  { 
    id: 'cantonese-sleep', 
    title: 'Aprende Cantonés mientras duermes', 
    description: 'Género: Cursos. Método de inmersión auditiva para niveles A2 a B2.', 
    url: 'https://youtu.be/5xrWJqDH4BI?si=nN_vdBaO5ayaADRu', 
    thumbnail: 'https://img.youtube.com/vi/5xrWJqDH4BI/maxresdefault.jpg', 
    category: 'Cursos' 
  },
  {
    id: 'nature-4k-relax',
    title: 'Naturaleza 4K: Relajación Extrema',
    description: 'Género: Documentales. Un viaje visual por los paisajes más impresionantes del planeta.',
    url: 'https://www.youtube.com/watch?v=6v2L2UGZJAM',
    thumbnail: 'https://img.youtube.com/vi/6v2L2UGZJAM/maxresdefault.jpg',
    category: 'Documentales'
  }
];

const DEFAULT_FEEDS: NewsItem[] = [
  { text: "Variety: Netflix expands its 4K library with new originals", url: "https://variety.com", source: "Variety" },
  { text: "The Hollywood Reporter: Next big blockbusters coming this season", url: "https://hollywoodreporter.com", source: "THR" },
  { text: "TechCrunch: AI in streaming reached new milestones", url: "https://techcrunch.com", source: "TechCrunch" },
  { text: "Deadline: Latest deals in the entertainment industry", url: "https://deadline.com", source: "Deadline" }
];

const THEME_CLASSES: Record<AppTheme, string> = {
  'netflix-red': '[--accent:#e50914] [--bg-glow:rgba(229,9,20,0.3)]',
  'prime-blue': '[--accent:#00bfff] [--bg-glow:rgba(0,191,255,0.3)]',
  'hbo-purple': '[--accent:#8b5cf6] [--bg-glow:rgba(139,92,246,0.3)]',
  'spotify-green': '[--accent:#1db954] [--bg-glow:rgba(29,185,84,0.3)]',
  'light-cinema': '[--accent:#333] [--bg-glow:rgba(0,0,0,0.1)]'
};

export default function App() {
  const [state, setState] = useState<LibraryState>(() => {
    const saved = getState();
    const mergedVideos = [...saved.videos];
    INITIAL_VIDEOS.forEach(iv => { if (!mergedVideos.find(v => v.id === iv.id)) mergedVideos.push(iv); });
    
    const mergedFeeds = (saved.config.tickerFeeds && saved.config.tickerFeeds.length > 0) 
      ? saved.config.tickerFeeds 
      : DEFAULT_FEEDS;

    return { 
      ...saved, 
      videos: mergedVideos, 
      config: {
        ...saved.config,
        activeTheme: saved.config.activeTheme || 'netflix-red',
        tickerEnabled: true,
        tickerFeeds: mergedFeeds,
        darkMode: saved.config.darkMode ?? true
      },
      notifications: saved.notifications || []
    };
  });
  
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('Inicio');
  const [playingVideo, setPlayingVideo] = useState<Video | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { saveState(state); }, [state]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const news = await getAgenticNews(state.config.language === 'en' ? 'en' : 'es');
        if (news && news.length > 0) {
          setState(prev => {
            const existingUrls = new Set(prev.config.tickerFeeds.map(f => f.url));
            const uniqueNews = news.filter(n => !existingUrls.has(n.url));
            return {
              ...prev,
              config: {
                ...prev.config,
                tickerFeeds: [...prev.config.tickerFeeds, ...uniqueNews]
              }
            };
          });
        }
      } catch (err) { console.error("Agentic news sync failed", err); }
    };
    fetchNews();
  }, [state.config.language]);

  const playUISound = () => { if (state.config.soundsEnabled) soundService.play(state.config.soundPack); };

  const handlePlayVideo = (video: Video) => {
    playUISound();
    setState(prev => ({
      ...prev,
      videos: prev.videos.map(v => v.id === video.id ? { ...v, lastWatchedAt: Date.now() } : v)
    }));
    setPlayingVideo(video);
  };

  const handleUpdateVideo = (videoId: string, updates: Partial<Video>) => {
    setState(prev => ({ ...prev, videos: prev.videos.map(v => v.id === videoId ? { ...v, ...updates } : v) }));
  };

  const handleMoveToFolder = (vId: string, fId: string | null) => {
    setState(prev => ({
      ...prev,
      videos: prev.videos.map(v => v.id === vId ? { ...v, folderId: fId } : v)
    }));
    playUISound();
  };

  const handleImportMemory = async (file: File) => {
    try {
      await importJSON(file);
      playUISound();
      setTimeout(() => window.location.reload(), 500);
    } catch (e) { console.error(e); }
  };

  const categoriesOrder: VideoCategory[] = ['Películas', 'Series', 'Bíblico', 'Documentales', 'Reels', 'Cursos', 'Favoritos', 'Historial', 'Duvi Video', 'Pruebas', 'Listas'];

  const filteredVideos = useMemo(() => {
    if (!searchQuery) return state.videos;
    const q = searchQuery.toLowerCase();
    return state.videos.filter(v => 
      v.title.toLowerCase().includes(q) || 
      v.description.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q)
    );
  }, [state.videos, searchQuery]);

  const getCategoryVideos = (cat: VideoCategory) => {
    if (cat === 'Favoritos') return filteredVideos.filter(v => v.isFavorite);
    if (cat === 'Historial') return [...filteredVideos].filter(v => v.lastWatchedAt).sort((a, b) => (b.lastWatchedAt || 0) - (a.lastWatchedAt || 0)).slice(0, 20);
    return filteredVideos.filter(v => v.category === cat);
  };

  const themeVariables = THEME_CLASSES[state.config.activeTheme] || THEME_CLASSES['netflix-red'];

  return (
    <div className={`min-h-screen font-sans transition-all duration-700 ${state.config.darkMode ? 'bg-black text-white' : 'bg-zinc-50 text-black'} ${themeVariables} ${isEditMode ? 'ring-8 ring-[var(--accent)]/30 ring-inset' : ''}`}>
      <Sidebar 
        activeCategory={activeCategory} 
        onSelectCategory={(cat) => { setActiveCategory(cat); playUISound(); }}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => { setIsSidebarCollapsed(!isSidebarCollapsed); playUISound(); }}
        onOpenAddModal={() => { setIsAddModalOpen(true); playUISound(); }}
        onImportMemory={handleImportMemory}
      />

      <TopBar 
        darkMode={state.config.darkMode}
        isEditMode={isEditMode}
        tickerEnabled={state.config.tickerEnabled}
        tickerFeeds={state.config.tickerFeeds}
        notifications={state.notifications}
        onToggleEditMode={() => { setIsEditMode(!isEditMode); playUISound(); }}
        onToggleDark={() => { setState(prev => ({...prev, config: {...prev.config, darkMode: !prev.config.darkMode}})); playUISound(); }}
        onOpenSettings={() => { setIsSettingsOpen(true); playUISound(); }}
        onOpenNotifications={() => { setActiveCategory('Notificaciones'); playUISound(); }}
        onClearNotifications={() => { setState(prev => ({ ...prev, notifications: [] })); playUISound(); }}
        onPlaySound={playUISound}
        onSearch={setSearchQuery}
      />

      <main className={`pt-16 transition-all duration-500 ${isSidebarCollapsed ? 'ml-0' : 'ml-64'}`}>
        {activeCategory === 'Inicio' && !searchQuery && <Slideshow videos={[...state.videos].reverse().slice(0, 6)} onSelect={handlePlayVideo} />}

        <div className={`px-8 pb-20 relative z-10 ${activeCategory === 'Inicio' ? (searchQuery ? 'mt-8' : 'mt-12') : 'mt-8'}`}>
          {activeCategory === 'Notificaciones' ? (
             <div className="max-w-4xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-8">
                <div className="flex justify-between items-center mb-10">
                   <h2 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-4"><Bell size={32} className="text-[var(--accent)]" /> Notificaciones</h2>
                   <button onClick={() => setState(prev => ({...prev, notifications: []}))} className="px-6 py-2 bg-zinc-800 rounded-full text-xs font-black uppercase hover:bg-red-600 transition-colors flex items-center gap-2"><Trash2 size={14}/> Limpiar Todo</button>
                </div>
                <div className="space-y-4">
                   {state.notifications.map(n => (
                     <div key={n.id} className="p-6 bg-zinc-900/50 rounded-[2rem] border border-white/5 flex items-start gap-4 hover:border-[var(--accent)] transition-all">
                        <CheckCircle size={20} className="text-green-500 mt-1" />
                        <div>
                           <p className="font-black uppercase italic tracking-tight text-[var(--accent)]">{n.title}</p>
                           <p className="text-zinc-400 text-sm leading-relaxed">{n.message}</p>
                           <p className="text-[10px] text-zinc-600 mt-2 font-bold">{new Date(n.time).toLocaleString()}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          ) : (
            (activeCategory === 'Inicio' ? categoriesOrder.filter(cat => getCategoryVideos(cat).length > 0) : [activeCategory]).map(cat => (
              <VideoRow 
                key={cat} 
                category={cat}
                folders={state.folders.filter(f => f.category === cat)}
                videos={getCategoryVideos(cat)} 
                isEditMode={isEditMode}
                onSelectVideo={handlePlayVideo}
                onUpdateVideo={handleUpdateVideo}
                onAddFolder={(c, n, col) => setState(prev => ({ ...prev, folders: [...prev.folders, { id: Math.random().toString(36).substr(2, 9), name: n, category: c, color: col }] }))}
                onMoveToFolder={handleMoveToFolder}
                onPlaySound={playUISound}
              />
            ))
          )}
        </div>
      </main>

      {playingVideo && <MasterPlayer video={playingVideo} onClose={() => setPlayingVideo(null)} />}
      {isSettingsOpen && <SettingsModal config={state.config} onSave={(c) => setState(prev => ({...prev, config: c}))} onClose={() => setIsSettingsOpen(false)} onPlaySound={playUISound} />}
      {isAddModalOpen && <AddContentModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onAdd={(v) => setState(prev => ({...prev, videos: [v, ...prev.videos]}))} />}
      
      <MediaConcierge 
        onAddVideo={(v) => setState(prev => ({...prev, videos: [v, ...prev.videos]}))} 
        onPlayVideo={handlePlayVideo} 
        onAddPlaylist={(p) => setState(prev => ({...prev, videos: [{ id: p.id, title: p.name, url: p.url, category: 'Listas', description: `Playlist M3U: ${p.name}`, thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400' }, ...prev.videos]}))} 
        onAddFolder={(f) => setState(prev => ({...prev, folders: [f, ...prev.folders]}))}
      />
    </div>
  );
}
