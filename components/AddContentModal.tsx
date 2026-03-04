
import React, { useState } from 'react';
import { X, Link, Upload, Cloud, Loader2, Sparkles, Share2, FileJson } from 'lucide-react';
import { Video, VideoCategory } from '../types';
import { GoogleGenAI, Type } from "@google/genai";
import { importJSON } from '../services/storageService';

interface AddContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (video: Video) => void;
}

const AddContentModal: React.FC<AddContentModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [activeTab, setActiveTab] = useState<'url' | 'local' | 'cloud'>('url');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<VideoCategory>('Películas');
  const [isEnriching, setIsEnriching] = useState(false);

  const handleNativeShareExport = async () => {
    const data = localStorage.getItem('duvi_stream_os_memory_card');
    if (!data) return alert("No hay datos.");
    
    if (navigator.share) {
      try {
        const blob = new Blob([data], { type: 'application/json' });
        const file = new File([blob], 'duvi_backup.json', { type: 'application/json' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'DUVI OS Memory Card',
            text: 'Backup de mi biblioteca'
          });
        } else {
          await navigator.share({ title: 'DUVI OS Data', text: data });
        }
      } catch (err) {
        // Fallback standard download
        const blob = new Blob([data], { type: 'application/json' });
        const urlObj = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = urlObj;
        a.download = 'duvi_memory_card.json';
        a.click();
      }
    } else {
      const blob = new Blob([data], { type: 'application/json' });
      const urlObj = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = urlObj;
      a.download = 'duvi_memory_card.json';
      a.click();
    }
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      try {
        await importJSON(e.target.files[0]);
        alert("Importación exitosa.");
        window.location.reload();
      } catch (err) {
        alert("Error al importar el archivo.");
      }
    }
  };

  const handleEnrichWithAI = async () => {
    if (!title) return alert("Escribe un título primero.");
    setIsEnriching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analiza: "${title}". Devuelve JSON: { "resumen": "string corto", "genero": "string", "categoriaSugerida": "Películas"|"Series"|"Documentales"|"Cursos" }`,
        config: { 
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              resumen: { type: Type.STRING },
              genero: { type: Type.STRING },
              categoriaSugerida: { type: Type.STRING }
            }
          }
        }
      });
      const data = JSON.parse(response.text);
      setDescription(`Género: ${data.genero}. ${data.resumen}`);
      if (data.categoriaSugerida) setCategory(data.categoriaSugerida as VideoCategory);
    } catch (error) {
      alert("Error con la IA.");
    } finally {
      setIsEnriching(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !title) return;
    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      title,
      description: description || 'Contenido manual',
      url,
      thumbnail: url.includes('youtube.com') || url.includes('youtu.be') 
        ? `https://img.youtube.com/vi/${extractYTId(url)}/maxresdefault.jpg`
        : `https://picsum.photos/seed/${Math.random()}/400/225`,
      category: category
    });
    onClose();
  };

  const extractYTId = (url: string) => {
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : '';
  };

  return (
    <div className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-zinc-900 w-full max-w-2xl rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl animate-in zoom-in-95">
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
          <h4 className="text-2xl font-black italic tracking-tighter">AÑADIR CONTENIDO</h4>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors"><X /></button>
        </div>

        <div className="flex bg-zinc-950 p-1">
          {(['url', 'local', 'cloud'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-xs font-black uppercase tracking-widest transition-all rounded-lg ${
                activeTab === tab ? 'bg-zinc-800 text-white shadow-inner' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab === 'url' && <span className="flex items-center justify-center gap-2"><Link size={14}/> URL</span>}
              {tab === 'local' && <span className="flex items-center justify-center gap-2"><Upload size={14}/> Local</span>}
              {tab === 'cloud' && <span className="flex items-center justify-center gap-2"><Cloud size={14}/> Memory Card</span>}
            </button>
          ))}
        </div>

        <div className="p-8 min-h-[400px] flex flex-col justify-center">
          {activeTab === 'url' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <label className="block text-[10px] font-black text-zinc-500 uppercase mb-2">Título del Contenido</label>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Ej: Fist of Legend" className="w-full bg-zinc-800 border-none rounded-xl p-4 text-white focus:ring-1 focus:ring-red-600 outline-none" />
                </div>
                <button type="button" onClick={handleEnrichWithAI} disabled={isEnriching} className="p-4 bg-zinc-800 rounded-xl hover:bg-zinc-700 text-red-500 transition-all border border-white/5">{isEnriching ? <Loader2 size={24} className="animate-spin" /> : <Sparkles size={24} />}</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase mb-2">Categoría</label>
                  <select value={category} onChange={e => setCategory(e.target.value as VideoCategory)} className="w-full bg-zinc-800 border-none rounded-xl p-4 text-white focus:ring-1 focus:ring-red-600 outline-none">
                    <option value="Películas">Películas</option>
                    <option value="Series">Series</option>
                    <option value="Bíblico">Bíblico</option>
                    <option value="Documentales">Documentales</option>
                    <option value="Reels">Reels</option>
                    <option value="Cursos">Cursos</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase mb-2">Enlace de Fuente</label>
                  <input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." className="w-full bg-zinc-800 border-none rounded-xl p-4 text-white focus:ring-1 focus:ring-red-600 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase mb-2">Sinopsis / Descripción</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Añade una descripción o usa la IA..." className="w-full bg-zinc-800 border-none rounded-xl p-4 text-white min-h-[100px] focus:ring-1 focus:ring-red-600 outline-none" />
              </div>
              <button className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl transition-all shadow-lg active:scale-95">GUARDAR EN BIBLIOTECA</button>
            </form>
          )}

          {activeTab === 'local' && (
            <div className="border-2 border-dashed border-zinc-700 rounded-[2.5rem] p-16 text-center hover:border-blue-500 transition-all cursor-pointer group bg-zinc-800/20">
              <Upload className="mx-auto mb-6 text-zinc-600 group-hover:text-blue-500 group-hover:scale-110 transition-all" size={60} />
              <p className="text-zinc-400 font-bold">Arrastra tus archivos multimedia locales</p>
              <p className="text-zinc-600 text-xs mt-2 uppercase tracking-widest font-black">MP4, WEBM, MKV soportados</p>
            </div>
          )}

          {activeTab === 'cloud' && (
            <div className="grid grid-cols-1 gap-6">
              <label className="w-full py-10 bg-zinc-800/30 border border-zinc-800 rounded-[3rem] flex flex-col items-center justify-center gap-4 hover:bg-blue-600/10 hover:border-blue-500 transition-all cursor-pointer group">
                <FileJson size={50} className="text-blue-500 group-hover:scale-110 transition-transform" />
                <div className="text-center">
                  <p className="font-black text-xl italic tracking-tighter uppercase">IMPORTAR NUBE</p>
                  <p className="text-zinc-500 text-xs font-bold mt-1">Cargar memoria externa nativa</p>
                </div>
                <input type="file" hidden accept=".json" onChange={handleFileImport} />
              </label>

              <button 
                onClick={handleNativeShareExport}
                className="w-full py-10 bg-zinc-800/30 border border-zinc-800 rounded-[3rem] flex flex-col items-center justify-center gap-4 hover:bg-red-600/10 hover:border-red-600 transition-all group"
              >
                <Share2 size={50} className="text-red-600 group-hover:scale-110 transition-transform" />
                <div className="text-center">
                  <p className="font-black text-xl italic tracking-tighter uppercase">EXPORTAR NUBE</p>
                  <p className="text-zinc-500 text-xs font-bold mt-1">Compartir Memory Card nativamente</p>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddContentModal;
