
import React, { useRef, useState } from 'react';
import { 
  ChevronLeft, ChevronRight, MoreVertical, FolderOpen, FolderPlus, 
  Check, GripVertical, ArrowLeft, Heart, Sparkles, Film, ListPlus, FolderClosed, Layers, Play
} from 'lucide-react';
import { Video, Folder, VideoCategory } from '../types';

interface VideoRowProps {
  category: string;
  videos: Video[];
  folders: Folder[];
  isEditMode: boolean;
  onSelectVideo: (video: Video) => void;
  onUpdateVideo: (vId: string, updates: Partial<Video>) => void;
  onAddFolder: (category: VideoCategory, name: string, color: string) => void;
  onMoveToFolder: (vId: string, fId: string | null) => void;
  onPlaySound: () => void;
}

const VideoRow: React.FC<VideoRowProps> = ({ 
  category, videos, folders, isEditMode, onSelectVideo, onUpdateVideo, onAddFolder, onMoveToFolder, onPlaySound 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showFolderCreator, setShowFolderCreator] = useState(false);
  const [focusedFolderId, setFocusedFolderId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderColor, setNewFolderColor] = useState('#e50914');

  const folderColors = ['#e50914', '#00bfff', '#10b981', '#f59e0b', '#8b5cf6', '#ffffff'];

  const handleDragStart = (e: React.DragEvent, vId: string) => {
    if (!isEditMode) return;
    onPlaySound();
    e.dataTransfer.setData("videoId", vId);
    e.dataTransfer.effectAllowed = "move";
    e.currentTarget.classList.add('opacity-40', 'scale-90');
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('opacity-40', 'scale-90');
    setDragOverId(null);
  };

  const handleDragOver = (e: React.DragEvent, fId: string | null) => {
    e.preventDefault();
    if (dragOverId !== fId) setDragOverId(fId);
  };

  const handleDrop = (e: React.DragEvent, fId: string | null) => {
    e.preventDefault();
    setDragOverId(null);
    const vId = e.dataTransfer.getData("videoId");
    if (vId) {
      onMoveToFolder(vId, fId);
      if (fId) {
        setSuccessId(fId);
        setTimeout(() => setSuccessId(null), 1500);
      }
    }
  };

  const looseVideos = videos.filter(v => !v.folderId);
  const focusedFolder = folders.find(f => f.id === focusedFolderId);
  const focusedVideos = videos.filter(v => v.folderId === focusedFolderId);

  if (focusedFolderId && focusedFolder) {
    return (
      <div className="mb-16 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex items-center gap-6 mb-10">
          <button onClick={() => { setFocusedFolderId(null); onPlaySound(); }} className="p-4 bg-zinc-800 rounded-full hover:bg-[var(--accent)] transition-all shadow-xl group">
            <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <h3 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3">
            <FolderOpen size={30} style={{ color: focusedFolder.color }} /> {focusedFolder.name}
          </h3>
        </div>
        <div 
          className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 min-h-[300px] p-6 rounded-[3rem] transition-all border-2 border-dashed ${dragOverId === focusedFolderId ? 'border-yellow-400 bg-yellow-400/5' : 'border-white/5'}`}
          onDragOver={e => handleDragOver(e, focusedFolderId)}
          onDrop={e => handleDrop(e, focusedFolderId)}
        >
          {focusedVideos.map(video => (
            <VideoCard key={video.id} video={video} folders={folders} isEditMode={isEditMode} onSelectVideo={onSelectVideo} onUpdateVideo={onUpdateVideo} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onMoveToFolder={onMoveToFolder} onPlaySound={onPlaySound} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-16 group/row relative overflow-visible">
      <div className="flex items-center justify-between mb-8 px-2">
        <h3 className="text-2xl font-black italic tracking-tighter flex items-center gap-3">
          <div className="w-1.5 h-8 bg-[var(--accent)] rounded-full shadow-[0_0_15px_var(--bg-glow)]"></div>
          {category.toUpperCase()}
        </h3>
        {isEditMode && (
          <div className="relative">
             {showFolderCreator && (
               <div className="absolute right-12 top-0 z-[100] bg-zinc-950 border border-white/10 p-5 rounded-[2rem] shadow-2xl flex flex-col gap-4 w-72 backdrop-blur-3xl animate-in slide-in-from-right-4">
                  <input autoFocus type="text" placeholder="Nombre de lista..." className="bg-zinc-800 rounded-xl p-4 text-xs text-white" value={newFolderName} onChange={e => setNewFolderName(e.target.value)} />
                  <div className="flex justify-between">{folderColors.map(c => <button key={c} onClick={() => setNewFolderColor(c)} className={`w-6 h-6 rounded-full transition-all ${newFolderColor === c ? 'ring-2 ring-white scale-125' : 'opacity-40'}`} style={{ backgroundColor: c }} />)}</div>
                  <button onClick={() => { if(newFolderName) { onAddFolder(category as VideoCategory, newFolderName, newFolderColor); setNewFolderName(''); setShowFolderCreator(false); onPlaySound(); } }} className="bg-[var(--accent)] py-3 rounded-xl font-black text-[10px] uppercase">CREAR CARPETA</button>
               </div>
             )}
             <button onClick={() => { setShowFolderCreator(!showFolderCreator); onPlaySound(); }} className="p-3 bg-zinc-800 rounded-full hover:bg-[var(--accent)] transition-all shadow-lg"><FolderPlus size={20} /></button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-5 mb-10 px-2 relative z-10">
        {folders.map(folder => (
          <div 
            key={folder.id}
            onDoubleClick={() => { setFocusedFolderId(folder.id); onPlaySound(); }}
            onDragOver={e => handleDragOver(e, folder.id)}
            onDragLeave={() => setDragOverId(null)}
            onDrop={e => handleDrop(e, folder.id)}
            className={`flex items-center gap-4 px-8 py-5 rounded-[2.5rem] border transition-all relative bg-zinc-900/40 select-none cursor-pointer group/folder
              ${dragOverId === folder.id ? 'border-yellow-400 scale-110 z-20 shadow-[0_0_30px_rgba(250,204,21,0.5)]' : 'border-white/5 hover:bg-zinc-800/80'}
              ${successId === folder.id ? 'ring-4 ring-green-500 scale-105 shadow-[0_0_40px_rgba(34,197,94,0.5)] animate-bounce' : ''}`}
            style={{ borderLeft: successId === folder.id ? '6px solid #22c55e' : `6px solid ${folder.color}` }}
          >
            {successId === folder.id ? <Check className="text-green-500" size={24} strokeWidth={4} /> : <FolderOpen size={24} style={{ color: folder.color }} />}
            <div className="flex flex-col">
              <span className="font-black text-sm uppercase italic tracking-tight">{folder.name}</span>
              <span className="text-[8px] text-zinc-500 uppercase tracking-widest">{dragOverId === folder.id ? 'SOLTAR AQUÍ' : 'DOBLE CLIC'}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative overflow-visible" onDragOver={e => handleDragOver(e, null)} onDrop={e => handleDrop(e, null)}>
        <div ref={scrollRef} className="flex gap-5 overflow-x-auto px-2 py-6 no-scrollbar scroll-smooth">
          {looseVideos.map(video => (
            <VideoCard key={video.id} video={video} folders={folders} isEditMode={isEditMode} onSelectVideo={onSelectVideo} onUpdateVideo={onUpdateVideo} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onMoveToFolder={onMoveToFolder} onPlaySound={onPlaySound} />
          ))}
        </div>
      </div>
    </div>
  );
};

const VideoCard: React.FC<{ 
  video: Video, folders: Folder[], isEditMode: boolean, onSelectVideo: any, onUpdateVideo: any, 
  onDragStart: any, onDragEnd: any, onMoveToFolder: any, onPlaySound: any 
}> = ({ video, folders, isEditMode, onSelectVideo, onUpdateVideo, onDragStart, onDragEnd, onMoveToFolder, onPlaySound }) => {
  const [showMenu, setShowMenu] = useState(false);
  const categories: VideoCategory[] = ['Películas', 'Series', 'Bíblico', 'Documentales', 'Duvi Video', 'Pruebas', 'Cursos', 'Reels', 'Listas'];

  return (
    <div className={`flex-none w-80 aspect-video bg-zinc-900 rounded-[1.5rem] overflow-visible cursor-pointer transition-all duration-500 relative group/card border border-white/5 ${isEditMode ? 'ring-2 ring-white/10 hover:ring-[var(--accent)]' : 'hover:scale-105 shadow-2xl'}`}>
      {isEditMode && (
        <div draggable onDragStart={e => onDragStart(e, video.id)} onDragEnd={onDragEnd} className="absolute top-3 left-3 z-40 p-2 bg-[var(--accent)] rounded-xl shadow-2xl cursor-grab active:cursor-grabbing hover:scale-110 transition-transform">
          <GripVertical size={20} className="text-white" strokeWidth={3} />
        </div>
      )}
      <div className="absolute top-3 right-3 z-40 flex gap-2">
        <button onClick={(e) => { e.stopPropagation(); onUpdateVideo(video.id, { isFavorite: !video.isFavorite }); onPlaySound(); }} className={`p-2.5 rounded-full transition-all ${video.isFavorite ? 'bg-[var(--accent)] text-white' : 'bg-black/60 text-white opacity-0 group-hover/card:opacity-100 hover:bg-[var(--accent)]'}`}><Heart size={18} fill={video.isFavorite ? "currentColor" : "none"} /></button>
        <button onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); onPlaySound(); }} className="p-2.5 bg-black/60 rounded-full text-white opacity-0 group-hover/card:opacity-100 hover:bg-zinc-700 transition-all"><MoreVertical size={18}/></button>
      </div>

      {/* Menú de 3 puntos Solapado (Overflow Fixed) */}
      {showMenu && (
        <div className="absolute top-14 right-0 z-[200] bg-zinc-950 border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-3 w-64 animate-in slide-in-from-top-2 overflow-y-auto max-h-[80vh] no-scrollbar">
           <div className="mb-4">
              <p className="text-[9px] font-black text-zinc-500 px-3 py-1 uppercase tracking-widest border-b border-white/5 mb-1 flex items-center gap-2"><Layers size={10}/> Mover a Carpeta:</p>
              <button onClick={(e) => { e.stopPropagation(); onMoveToFolder(video.id, null); setShowMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-[10px] font-bold uppercase flex items-center gap-2">Escritorio Principal</button>
              {folders.map(f => (
                <button key={f.id} onClick={(e) => { e.stopPropagation(); onMoveToFolder(video.id, f.id); setShowMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-[10px] font-bold uppercase flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: f.color }} /> {f.name}
                </button>
              ))}
           </div>
           
           <div>
              <p className="text-[9px] font-black text-amber-500 px-3 py-1 uppercase tracking-widest border-b border-white/5 mb-1 flex items-center gap-2"><Layers size={10}/> Cambiar Categoría:</p>
              {categories.map(cat => (
                <button key={cat} onClick={(e) => { e.stopPropagation(); onUpdateVideo(video.id, { category: cat }); setShowMenu(false); onPlaySound(); }} className={`w-full text-left px-3 py-2 rounded-lg hover:bg-zinc-800 text-[10px] font-bold uppercase flex items-center justify-between ${video.category === cat ? 'text-[var(--accent)]' : ''}`}>
                  {cat} {video.category === cat && <Check size={10}/>}
                </button>
              ))}
           </div>
        </div>
      )}

      <div 
        onClick={() => !isEditMode && onSelectVideo(video)}
        className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all bg-black/40 rounded-[1.5rem]"
      >
         <div className="p-4 bg-[var(--accent)] rounded-full shadow-[0_0_20px_var(--bg-glow)] scale-50 group-hover/card:scale-100 transition-transform">
            <Play size={32} fill="white" className="text-white ml-1" />
         </div>
      </div>

      <img src={video.thumbnail} className="w-full h-full object-cover select-none pointer-events-none rounded-[1.5rem]" alt={video.title} />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-all p-5 flex flex-col justify-end pointer-events-none z-40 rounded-[1.5rem]">
        <p className="font-black text-lg italic tracking-tight pointer-events-auto cursor-pointer hover:text-[var(--accent)] transition-colors" onClick={(e) => { e.stopPropagation(); if(!isEditMode) onSelectVideo(video); }}>{video.title}</p>
        <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{video.category}</span>
      </div>
    </div>
  );
};

export default VideoRow;
