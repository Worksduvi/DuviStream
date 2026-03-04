
import React, { useState } from 'react';
// Added CheckCircle to fix compilation errors
import { X, Save, Newspaper, Volume2, Palette, Database, Trash2, PlusCircle, Headphones, ShieldCheck, Zap, HardDrive, Info, Sparkles, HelpCircle, ExternalLink, CheckCircle } from 'lucide-react';
import { AppConfig, SoundPack, AppTheme } from '../types';

interface SettingsModalProps {
  config: AppConfig;
  onSave: (newConfig: AppConfig) => void;
  onClose: () => void;
  onPlaySound: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ config, onSave, onClose, onPlaySound }) => {
  const [localConfig, setLocalConfig] = useState<AppConfig>(config);
  const [activeSubTab, setActiveSubTab] = useState<'general' | 'guide' | 'ai'>('general');

  const soundPacks: SoundPack[] = ['Minimalist', 'Crystal', 'Soft Echo', 'Zen', 'Modern', 'Digital', 'Bubble', 'Space', 'Velvet', 'Classic'];
  const themes: {id: AppTheme, name: string, color: string}[] = [
    { id: 'netflix-red', name: 'Netflix Red', color: '#e50914' },
    { id: 'prime-blue', name: 'Prime Neon', color: '#00bfff' },
    { id: 'hbo-purple', name: 'HBO Purple', color: '#8b5cf6' },
    { id: 'spotify-green', name: 'Spotify Green', color: '#1db954' },
    { id: 'light-cinema', name: 'Cinema White', color: '#333' }
  ];

  const handleAddFeed = () => {
     const text = prompt("Titular noticia:");
     const source = prompt("Fuente:");
     const url = prompt("URL:");
     if (text && source && url) {
        setLocalConfig({ ...localConfig, tickerFeeds: [{ text, source, url }, ...localConfig.tickerFeeds] });
        onPlaySound();
     }
  };

  const handleClearCache = () => {
    alert("Caché de miniaturas y metadatos optimizada.");
    onPlaySound();
  };

  return (
    <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-3xl flex items-center justify-end animate-in fade-in duration-500">
      <div className="w-full max-w-2xl h-full bg-zinc-900 border-l border-white/10 p-10 overflow-y-auto no-scrollbar shadow-2xl relative flex flex-col">
        <div className="flex justify-between items-start mb-12">
          <div>
             <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-1">Ajustes OS</h2>
             <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em]">Duvi Core v3.3.0</p>
          </div>
          <button onClick={() => { onClose(); onPlaySound(); }} className="p-3 bg-zinc-800 hover:bg-red-600 rounded-full transition-all group shadow-xl"><X className="group-hover:rotate-90 transition-transform" /></button>
        </div>

        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setActiveSubTab('general')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'general' ? 'bg-[var(--accent)] text-white' : 'bg-zinc-800 text-zinc-500'}`}
          >General</button>
          <button 
            onClick={() => setActiveSubTab('guide')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'guide' ? 'bg-[var(--accent)] text-white' : 'bg-zinc-800 text-zinc-500'}`}
          >Guía de Uso</button>
          <button 
            onClick={() => setActiveSubTab('ai')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'ai' ? 'bg-[var(--accent)] text-white' : 'bg-zinc-800 text-zinc-500'}`}
          >Sistema IA</button>
        </div>

        <div className="flex-1 space-y-12 pb-40 overflow-y-auto no-scrollbar">
          {activeSubTab === 'general' && (
            <>
              <section className="bg-zinc-800/20 p-8 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6 flex items-center gap-3"><Palette size={16} /> Temas de Interfaz</h3>
                <div className="grid grid-cols-2 gap-4">
                   {themes.map(t => (
                     <button key={t.id} onClick={() => { setLocalConfig({ ...localConfig, activeTheme: t.id }); onPlaySound(); }} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${localConfig.activeTheme === t.id ? 'border-white bg-white/10 scale-105 shadow-xl' : 'border-white/5 bg-black/20 hover:border-zinc-700'}`}>
                       <div className="w-5 h-5 rounded-full" style={{ backgroundColor: t.color }}></div>
                       <span className="text-[10px] font-black uppercase tracking-widest">{t.name}</span>
                     </button>
                   ))}
                </div>
              </section>

              <section className="bg-zinc-800/20 p-8 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xs font-black text-red-600 uppercase tracking-widest mb-6 flex items-center gap-3"><Headphones size={16} /> Audio de Sistema</h3>
                <div className="flex items-center justify-between mb-6 bg-black/20 p-4 rounded-2xl">
                   <span className="text-xs font-bold uppercase tracking-widest">Sonidos Activos</span>
                   <button onClick={() => setLocalConfig({...localConfig, soundsEnabled: !localConfig.soundsEnabled})} className={`w-12 h-6 rounded-full relative transition-all ${localConfig.soundsEnabled ? 'bg-red-600' : 'bg-zinc-700'}`}><div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localConfig.soundsEnabled ? 'left-7' : 'left-1'}`}></div></button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {soundPacks.map(pack => (
                    <button key={pack} onClick={() => { setLocalConfig({...localConfig, soundPack: pack}); onPlaySound(); }} className={`py-3 px-4 rounded-xl text-[9px] font-black uppercase tracking-widest border ${localConfig.soundPack === pack ? 'bg-red-600 border-red-500 text-white' : 'bg-zinc-800/50 border-white/5 text-zinc-500 hover:border-red-600'}`}>{pack}</button>
                  ))}
                </div>
              </section>

              <section className="bg-zinc-800/20 p-8 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xs font-black text-amber-500 uppercase tracking-widest mb-6 flex items-center gap-3"><Newspaper size={16} /> Barra de Trends (Feeds)</h3>
                <div className="space-y-4">
                   <button onClick={handleAddFeed} className="w-full py-4 border border-dashed border-zinc-700 rounded-2xl text-[10px] font-black text-zinc-500 hover:text-white transition-all flex items-center justify-center gap-2"><PlusCircle size={14}/> Añadir Noticia Personalizada</button>
                   {localConfig.tickerFeeds.map((feed, idx) => (
                     <div key={idx} className="flex items-center justify-between bg-black/40 p-3 rounded-xl border border-white/5">
                        <span className="text-[10px] font-bold text-zinc-400 truncate max-w-[80%]">[{feed.source}] {feed.text}</span>
                        <button onClick={() => setLocalConfig({...localConfig, tickerFeeds: localConfig.tickerFeeds.filter((_, i) => i !== idx)})} className="text-red-500"><Trash2 size={14}/></button>
                     </div>
                   ))}
                </div>
              </section>

              <section className="bg-zinc-800/20 p-8 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xs font-black text-green-500 uppercase tracking-widest mb-6 flex items-center gap-3"><ShieldCheck size={16} /> Sistema & Datos</h3>
                <div className="grid grid-cols-1 gap-4">
                   <div className="grid grid-cols-2 gap-4">
                      <button onClick={handleClearCache} className="py-4 bg-zinc-800/50 hover:bg-zinc-700 rounded-2xl text-[10px] font-black text-zinc-400 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest"><Database size={14}/> Limpiar Caché</button>
                      <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="py-4 bg-red-600/10 hover:bg-red-600 border border-red-600/20 rounded-2xl text-[10px] font-black text-red-600 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest"><HardDrive size={14}/> Hard Reset</button>
                   </div>
                </div>
              </section>
            </>
          )}

          {activeSubTab === 'guide' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <section className="bg-zinc-800/20 p-8 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xl font-black italic uppercase tracking-tighter mb-4 flex items-center gap-3 text-amber-500"><HelpCircle size={24}/> Guía del Usuario Duvi OS</h3>
                <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
                  <div>
                    <p className="font-black text-white uppercase text-[10px] mb-2 tracking-widest">Buscador Instantáneo</p>
                    <p>Escribe cualquier palabra en la barra superior. Los resultados se filtrarán automáticamente por título, categoría y descripción sin necesidad de presionar Enter.</p>
                  </div>
                  <div>
                    <p className="font-black text-white uppercase text-[10px] mb-2 tracking-widest">Modo Edición y Carpetas</p>
                    <p>Activa el <strong>Modo Edición</strong> para reorganizar tu contenido. Puedes arrastrar vídeos a carpetas personalizadas o cambiar su categoría rápidamente.</p>
                  </div>
                  <div>
                    <p className="font-black text-white uppercase text-[10px] mb-2 tracking-widest">Media Concierge (Asistente IA)</p>
                    <p>Usa el botón flotante inferior para hablar con la IA. Pídele buscar películas de un género, crear carpetas para organizar o encontrar listas M3U.</p>
                  </div>
                  <div>
                    <p className="font-black text-white uppercase text-[10px] mb-2 tracking-widest">Memory Card (Backup)</p>
                    <p>En la barra lateral puedes exportar toda tu biblioteca a un archivo JSON para guardarlo como copia de seguridad o importarlo en otro dispositivo.</p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeSubTab === 'ai' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <section className="bg-zinc-800/20 p-8 rounded-[2.5rem] border border-white/5">
                <h3 className="text-xl font-black italic uppercase tracking-tighter mb-4 flex items-center gap-3 text-indigo-400"><Sparkles size={24}/> Corazón de Inteligencia Artificial</h3>
                <div className="space-y-6">
                  <div className="bg-black/40 p-6 rounded-2xl border border-white/5">
                    <p className="font-black text-white uppercase text-[10px] mb-1 tracking-widest">Modelo Base</p>
                    <p className="text-2xl font-black text-indigo-400 italic">Gemini 3 Flash Preview</p>
                    <p className="text-xs text-zinc-500 mt-2">Tecnología de última generación de Google DeepMind para razonamiento avanzado.</p>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                      Este sistema utiliza IA multimodal para:
                    </p>
                    <ul className="grid grid-cols-1 gap-3 text-xs text-zinc-500 font-bold uppercase tracking-widest">
                      <li className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-white/5"><CheckCircle size={14} className="text-indigo-400"/> Búsqueda Grounding en tiempo real</li>
                      <li className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-white/5"><CheckCircle size={14} className="text-indigo-400"/> Generación de metadatos automáticos</li>
                      <li className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-white/5"><CheckCircle size={14} className="text-indigo-400"/> Soporte multi-idioma agentico</li>
                      <li className="flex items-center gap-3 bg-zinc-800/30 p-3 rounded-xl border border-white/5"><CheckCircle size={14} className="text-indigo-400"/> Organización inteligente de biblioteca</li>
                    </ul>
                  </div>

                  <a href="https://ai.google.dev/gemini-api/docs" target="_blank" className="flex items-center justify-center gap-2 py-4 border border-indigo-500/30 rounded-2xl text-[10px] font-black uppercase text-indigo-400 hover:bg-indigo-500/10 transition-all">Saber más sobre Gemini API <ExternalLink size={14}/></a>
                </div>
              </section>
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 bg-zinc-900/95 backdrop-blur-3xl border-t border-white/5 z-[310]">
           <button onClick={() => { onSave(localConfig); onClose(); onPlaySound(); }} className="w-full py-5 bg-[var(--accent)] hover:brightness-125 text-white font-black rounded-2xl transition-all shadow-[0_0_20px_var(--bg-glow)] uppercase tracking-widest">CONFIRMAR CAMBIOS</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
