
import React, { useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { X, ExternalLink, HelpCircle } from 'lucide-react';
import { Video } from '../types';

interface MasterPlayerProps {
  video: Video;
  onClose: () => void;
}

const MasterPlayer: React.FC<MasterPlayerProps> = ({ video, onClose }) => {
  const [hasError, setHasError] = useState(false);
  const [showCompatibility, setShowCompatibility] = useState(false);
  const [isReady, setIsReady] = useState(false);

  // We only start playing once the player reports it is "Ready".
  // This prevents the browser from trying to play and pause simultaneously 
  // if the component mounts/unmounts rapidly.
  const handleClose = () => {
    // We call onClose directly. Removing the element from DOM is generally 
    // cleaner than toggling the 'playing' prop to false which explicitly 
    // calls .pause() on the underlying media element and interrupts the play promise.
    onClose();
  };

  const handleError = (e: any) => {
    console.error('React Player Error:', e);
    setHasError(true);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black">
      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex flex-col">
          <h4 className="text-xl font-bold">{video.title}</h4>
          {video.category === 'Pruebas' && (
            <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest">Contenido de Prueba Real</span>
          )}
        </div>
        <div className="flex gap-4">
           <button 
            onClick={() => setShowCompatibility(true)}
            className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="Compatibilidad"
          >
            <HelpCircle size={24} />
          </button>
          <button 
            onClick={handleClose}
            className="p-2 bg-red-600 rounded-full hover:bg-red-700 transition-colors shadow-lg"
            aria-label="Cerrar reproductor"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {!hasError ? (
        <div className="w-full h-full">
          <ReactPlayer 
            key={video.id} 
            url={video.url}
            width="100%"
            height="100%"
            playing={isReady} // Only true after onReady
            controls={true}
            onReady={() => setIsReady(true)}
            onError={handleError}
            config={{
              youtube: {
                playerVars: { 
                  autoplay: 1,
                  modestbranding: 1,
                  rel: 0,
                  origin: window.location.origin
                }
              }
            }}
          />
        </div>
      ) : (
        /* Rescue Card (Tarjeta de Rescate) */
        <div className="max-w-xl w-full p-8 bg-gray-900 rounded-2xl border border-red-500 shadow-2xl animate-pulse flex flex-col items-center text-center">
          <img src={video.thumbnail} alt="Fallback" className="w-full h-48 object-cover rounded-lg mb-6 shadow-lg grayscale" />
          <h5 className="text-2xl font-bold text-red-500 mb-2">Restricción Detectada</h5>
          <p className="text-gray-400 mb-8">
            Lo sentimos, este contenido tiene restricciones de reproducción externa (Error 153 o similar).
          </p>
          <a 
            href={video.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all hover:scale-105 shadow-xl"
          >
            Ver en Fuente Original <ExternalLink size={20} />
          </a>
        </div>
      )}

      {/* Compatibility Modal */}
      {showCompatibility && (
        <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900 p-8 rounded-2xl max-w-md w-full border border-gray-700">
            <h6 className="text-xl font-bold mb-4 text-blue-400">Master Player Compatibility</h6>
            <p className="text-gray-400 mb-6">
              Este reproductor está optimizado para múltiples plataformas.
            </p>
            <ul className="space-y-2 mb-8 text-sm text-gray-300">
              <li className="flex items-center gap-2">✅ MP4 & WebM</li>
              <li className="flex items-center gap-2">✅ YouTube</li>
              <li className="flex items-center gap-2">✅ Facebook & Twitch</li>
              <li className="flex items-center gap-2">✅ Vimeo & DailyMotion</li>
              <li className="flex items-center gap-2">✅ SoundCloud & Streamable</li>
            </ul>
            <button 
              onClick={() => setShowCompatibility(false)}
              className="w-full py-3 bg-blue-600 rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterPlayer;
