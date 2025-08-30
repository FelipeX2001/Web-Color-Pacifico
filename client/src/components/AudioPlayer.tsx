import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioPlayer() {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  useEffect(() => {
    // Crear el elemento de audio
    audioRef.current = new Audio('/audio/En los Manglares - Cancion de fondo.mp3');
    
    if (audioRef.current) {
      // Configurar el audio para reproducción en bucle
      audioRef.current.loop = true;
      // Iniciar volumen bajo
      audioRef.current.volume = 0.3;
      
      // Reproducir automáticamente si está permitido por el navegador
      const playPromise = audioRef.current.play();
      
      // Manejar errores de reproducción automática
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("La reproducción automática fue bloqueada:", error);
          // No hacemos nada, el usuario deberá hacer clic en el botón para reproducir
        });
      }
    }
    
    // Limpiar al desmontar
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);
  
  // Manejar el cambio de estado de mute/unmute
  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        // Unmute: restaurar volumen y reproducir
        audioRef.current.volume = 0.3;
        audioRef.current.play().catch(err => console.log("Error al reproducir:", err));
      } else {
        // Mute: pausar completamente el audio
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };
  
  return (
    <button 
      onClick={toggleMute} 
      className="fixed bottom-4 right-4 z-50 bg-black bg-opacity-70 p-3 rounded-full text-white hover:bg-opacity-90 transition-all duration-300"
      aria-label={isMuted ? "Activar música" : "Silenciar música"}
      title={isMuted ? "Activar música" : "Silenciar música"}
    >
      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </button>
  );
}