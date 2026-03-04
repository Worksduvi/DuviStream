
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, Plus, Play, ListPlus, FolderPlus, Search, Settings, Trash2, HelpCircle, Info, Sparkles } from 'lucide-react';
import { getMediaAdvice } from '../services/geminiService';
import { Video, Playlist, Folder } from '../types';
import { soundService } from '../services/soundService';

interface MediaConciergeProps {
  onAddVideo: (video: Video) => void;
  onPlayVideo: (video: Video) => void;
  onAddPlaylist: (playlist: Playlist) => void;
  onAddFolder: (folder: Folder) => void;
}

const MediaConcierge: React.FC<MediaConciergeProps> = ({ onAddVideo, onPlayVideo, onAddPlaylist, onAddFolder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showMiniSettings, setShowMiniSettings] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string, videos?: Video[], playlists?: Playlist[], suggestions?: string[], folderToCreate?: any}[]>([
    { 
      role: 'bot', 
      text: '¡Hola! Soy tu Media Concierge Agentico. Mi motor es Gemini 3 Flash Preview. ¿Buscas algún contenido o quieres organizar tus carpetas?',
      suggestions: ['Películas de acción 80s', 'Listas M3U deportes', 'Organizar mis cursos', 'Noticias tecnológicas']
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim() || isLoading) return;
    
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    if (!customInput) setInput('');
    setIsLoading(true);

    try {
      const result = await getMediaAdvice(textToSend);
      
      const botVideos = result.videos?.map((v: any) => ({
        ...v,
        id: Math.random().toString(36).substr(2, 9),
        thumbnail: v.thumbnail || `https://img.youtube.com/vi/${extractYTId(v.url)}/maxresdefault.jpg` || `https://picsum.photos/seed/${Math.random()}/200/120`,
      })) || [];

      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: result.message || 'Procesado con éxito.',
        videos: botVideos,
        playlists: result.playlists || [],
        suggestions: result.suggestions || [],
        folderToCreate: result.folderToCreate
      }]);
      soundService.play('Modern');
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: 'Error de respuesta. Por favor, revisa tu conexión o intenta de nuevo en unos segundos.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const extractYTId = (url: string) => {
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : '';
  };

  const miniSettingsOptions = [
    { label: 'Reset Chat', icon: Trash2, action: () => setMessages([messages[0]]) },
    { label: 'Gemini 3 Pro', icon: Info, action: () => alert('Usando Gemini 3 Flash Preview - Latencia Ultra-Baja') },
    { label: 'Voz Nativa', icon: HelpCircle, action: () => alert('Voz en desarrollo para v4.0') },
    { label: 'Contexto AI', icon: Sparkles, action: () => alert('Contexto de biblioteca sincronizado.') }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[500]">
      {isOpen ? (
        <div className="bg-zinc-900 w-[420px] h-[650px] rounded-[2.5rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
          <div className="p-5 bg-zinc-800 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl shadow-lg shadow-red-600/20 animate-pulse">
                <Bot size={22} className="text-white" />
              </div>
              <div>
                <span className="font-black text-xs uppercase tracking-widest text-white">Concierge Duvi</span>
                <p className="text-[9px] text-green-500 font-bold uppercase tracking-tighter flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> IA Activa
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              <button onClick={() => setShowMiniSettings(!showMiniSettings)} className={`p-2 rounded-full transition-colors ${showMiniSettings ? 'bg-red-600 text-white' : 'hover:bg-zinc-700 text-zinc-400'}`}><Settings size={18} /></button>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-zinc-700 rounded-full transition-colors"><X size={20} className="text-zinc-400" /></button>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden flex flex-col">
            {showMiniSettings && (
              <div className="absolute inset-0 z-[60] bg-black/95 backdrop-blur-md p-8 animate-in fade-in duration-300">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 mb-8 text-center">Configuración del Agente</h4>
                <div className="grid grid-cols-2 gap-4">
                  {miniSettingsOptions.map((opt, i) => (
                    <button 
                      key={i} 
                      onClick={() => { opt.action(); setShowMiniSettings(false); soundService.play('Digital'); }}
                      className="flex flex-col items-center justify-center p-6 bg-zinc-800 rounded-[2rem] border border-white/5 hover:border-red-600 transition-all group"
                    >
                      <opt.icon size={24} className="mb-3 text-zinc-500 group-hover:text-white" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-center">{opt.label}</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => setShowMiniSettings(false)} className="mt-12 w-full py-4 bg-zinc-800 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-zinc-700 transition-colors">Cerrar Ajustes</button>
              </div>
            )}

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar pb-10">
              {messages.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-red-600 text-white font-bold' : 'bg-zinc-800 text-zinc-200'}`}>
                    {m.text}
                  </div>
                  
                  {m.folderToCreate && (
                    <div className="mt-4 p-4 bg-zinc-800/80 border border-white/5 rounded-2xl w-full flex items-center justify-between group animate-in slide-in-from-left-4">
                      <div className="flex items-center gap-3">
                        <FolderPlus size={20} className="text-amber-500" />
                        <span className="text-xs font-bold uppercase tracking-widest">{m.folderToCreate.name}</span>
                      </div>
                      <button 
                        onClick={() => {
                          onAddFolder({ id: Math.random().toString(36).substr(2, 9), ...m.folderToCreate });
                          setMessages(prev => [...prev, { role: 'bot', text: `¡Carpeta "${m.folderToCreate.name}" creada con éxito!` }]);
                        }}
                        className="px-3 py-1.5 bg-zinc-700 rounded-xl text-[10px] font-black uppercase hover:bg-amber-600 transition-all"
                      >Crear</button>
                    </div>
                  )}

                  {m.videos && m.videos.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 gap-3 w-full animate-in slide-in-from-bottom-4">
                      <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                        <Search size={10}/> Resultados encontrados:
                      </p>
                      {m.videos.slice(0, 5).map(v => (
                        <div key={v.id} className="bg-zinc-800/40 p-3 rounded-2xl border border-white/5 flex gap-4 group hover:border-[var(--accent)] transition-all">
                          <img src={v.thumbnail} className="w-24 h-14 object-cover rounded-xl shadow-lg" alt="thumb" />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <p className="text-[11px] font-black truncate text-zinc-100 group-hover:text-white">{v.title}</p>
                            <div className="flex gap-2">
                              <button onClick={() => { onAddVideo(v); soundService.play('Digital'); }} className="p-1.5 bg-zinc-700 hover:bg-red-600 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 transition-all"><Plus size={10} /> Añadir</button>
                              <button onClick={() => onPlayVideo(v)} className="p-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-[9px] font-black uppercase flex items-center gap-1 transition-all"><Play size={10} /> Ver</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {m.playlists && m.playlists.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 gap-2 w-full animate-in zoom-in-95">
                      {m.playlists.map(p => (
                         <button 
                          key={p.id}
                          onClick={() => { onAddPlaylist(p); soundService.play('Crystal'); }}
                          className="w-full p-4 bg-green-600/10 border border-green-500/20 rounded-2xl text-left text-[11px] flex items-center justify-between group hover:bg-green-600 transition-all shadow-lg"
                         >
                           <span className="flex items-center gap-3 font-bold"><ListPlus size={16} className="text-green-500 group-hover:text-white" /> {p.name}</span>
                           <span className="opacity-0 group-hover:opacity-100 font-black uppercase text-[9px]">Añadir a Listas</span>
                         </button>
                      ))}
                    </div>
                  )}

                  {m.suggestions && m.suggestions.length > 0 && !isLoading && (
                    <div className="mt-4 flex flex-wrap gap-2 w-full">
                      {m.suggestions.map((s, idx) => (
                        <button 
                          key={idx} 
                          onClick={() => handleSend(s)}
                          className="px-4 py-2 bg-zinc-800/80 border border-white/5 hover:border-red-600 hover:text-white rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-400 transition-all active:scale-95 shadow-md"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-3 p-4 bg-zinc-800/30 rounded-2xl border border-white/5 animate-pulse">
                  <Bot size={16} className="text-red-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Duvi IA analizando contenidos...</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-5 bg-zinc-950/80 backdrop-blur-md border-t border-white/5 flex gap-3">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="¿Qué contenido buscamos hoy?"
              className="flex-1 bg-zinc-800 border-none rounded-2xl px-5 py-3 text-sm focus:ring-1 focus:ring-red-600 outline-none text-white placeholder:text-zinc-600 font-medium"
            />
            <button onClick={() => handleSend()} className="p-3 bg-red-600 rounded-2xl hover:bg-red-700 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-600/20">
              <Send size={20} className="text-white" />
            </button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="p-5 bg-gradient-to-br from-red-600 to-red-800 rounded-full shadow-[0_0_30px_rgba(229,9,20,0.5)] hover:scale-110 transition-transform active:scale-90 group">
          <MessageSquare size={28} className="text-white group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default MediaConcierge;
