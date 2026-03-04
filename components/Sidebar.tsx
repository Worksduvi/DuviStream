
import React, { useRef } from 'react';
import { Home, Film, Tv, FileText, PlaySquare, Video, ChevronLeft, ChevronRight, PlusCircle, FlaskConical, BookOpen, Clock, Upload, HardDrive, ListOrdered, Sparkles } from 'lucide-react';
import { VideoCategory } from '../types';
import { exportJSON } from '../services/storageService';

interface SidebarProps {
  activeCategory: VideoCategory;
  onSelectCategory: (cat: VideoCategory) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenAddModal: () => void;
  onImportMemory: (file: File) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeCategory, onSelectCategory, isCollapsed, onToggleCollapse, onOpenAddModal, onImportMemory
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const menuItems = [
    { name: 'Inicio', icon: Home },
    { name: 'Películas', icon: Film },
    { name: 'Series', icon: Tv },
    { name: 'Bíblico', icon: BookOpen, color: 'text-amber-400' },
    { name: 'Documentales', icon: FileText },
    { name: 'Reels', icon: PlaySquare },
    { name: 'Cursos', icon: BookOpen, color: 'text-green-500' },
    { name: 'Historial', icon: Clock, color: 'text-blue-400' },
    { name: 'Duvi Video', icon: Video, color: 'text-blue-500' },
    { name: 'Pruebas', icon: FlaskConical, color: 'text-yellow-500' },
    { name: 'Listas', icon: ListOrdered, color: 'text-purple-500' },
  ];

  return (
    <>
      <button onClick={onToggleCollapse} className={`fixed top-1/2 -translate-y-1/2 z-[60] bg-zinc-800 border border-white/10 p-2 rounded-full transition-all duration-500 hover:bg-[var(--accent)] shadow-xl ${isCollapsed ? 'left-4' : 'left-[244px]'}`}>
        {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      <aside className={`fixed h-screen bg-black border-r border-white/5 transition-all duration-500 z-50 overflow-y-auto no-scrollbar ${isCollapsed ? 'w-0' : 'w-64'}`}>
        <div className="p-8 group cursor-pointer relative overflow-hidden">
           {/* LOGO DINÁMICO ÚNICO DUVI CORE */}
           <div className="relative z-10 flex flex-col gap-2">
              <div className="flex items-center gap-4">
                 <div className="relative w-14 h-14 flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-900 rounded-[1.2rem] transform -rotate-6 group-hover:rotate-0 group-hover:scale-110 transition-all duration-500 shadow-[0_0_20px_rgba(229,9,20,0.4)]">
                        <div className="absolute inset-1 border border-white/20 rounded-[0.9rem] border-dashed animate-[spin_10s_linear_infinite]"></div>
                    </div>
                    <div className="relative z-20 text-white font-black text-2xl animate-pulse">D</div>
                    <div className="absolute bottom-0 right-0 w-5 h-5 bg-white rounded-full flex items-center justify-center border-2 border-black transform translate-x-1 translate-y-1">
                       <Sparkles size={12} className="text-red-600 animate-bounce" />
                    </div>
                 </div>
                 <div>
                    <h1 className="text-2xl font-black italic tracking-tighter flex items-center group/logo overflow-hidden">
                       <span className="text-white">DUVI</span>
                       <span className="bg-red-600 px-1.5 ml-1 text-black not-italic transform -skew-x-12">STREAM</span>
                    </h1>
                    <div className="h-0.5 w-full bg-gradient-to-r from-red-600 to-transparent mt-1 animate-pulse"></div>
                 </div>
              </div>
              <p className="text-[8px] font-black uppercase tracking-[0.5em] text-zinc-600 pl-1 mt-1">AGENTIC OS CORE v3.3</p>
           </div>
        </div>

        <nav className="px-4 mt-6 pb-20">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button onClick={() => onSelectCategory(item.name as VideoCategory)} className={`w-full flex items-center gap-4 p-3.5 rounded-2xl transition-all group ${activeCategory === item.name ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}>
                  <item.icon size={20} className={item.color || (activeCategory === item.name ? 'text-[var(--accent)]' : 'text-zinc-500 group-hover:text-[var(--accent)]')} />
                  <span className="text-sm tracking-wide">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-8 border-t border-white/5">
             <h4 className="px-4 mb-4 text-[10px] font-black text-zinc-600 uppercase tracking-widest">Sistema Maestro</h4>
             <div className="space-y-2">
                <button onClick={onOpenAddModal} className="w-full flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/50 border border-white/5 text-zinc-400 hover:border-[var(--accent)] hover:text-white transition-all font-bold uppercase text-[10px] tracking-widest group">
                  <PlusCircle size={18} className="text-[var(--accent)] group-hover:rotate-90 transition-transform" />
                  <span>NUEVO CONTENIDO</span>
                </button>
                <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/50 border border-white/5 text-zinc-400 hover:border-blue-500 hover:text-white transition-all font-bold uppercase text-[10px] tracking-widest">
                  <Upload size={18} className="text-blue-500" />
                  <span>IMPORTAR NUBE</span>
                </button>
                <button onClick={() => exportJSON()} className="w-full flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/50 border border-white/5 text-zinc-400 hover:border-green-500 hover:text-white transition-all font-bold uppercase text-[10px] tracking-widest">
                  <HardDrive size={18} className="text-green-500" />
                  <span>MEMORIA LOCAL</span>
                </button>
             </div>
             <input type="file" ref={fileInputRef} hidden accept=".json" onChange={(e) => e.target.files?.[0] && onImportMemory(e.target.files[0])} />
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
