import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

export default function HeroSection() {
  const isMobile = useIsMobile();
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isLaunched, setIsLaunched] = useState(false);
  
  useEffect(() => {
    // Fecha de lanzamiento: 23 de agosto 2025, 00:00 (Colombia UTC-5)
    const launchDate = new Date('2025-08-23T05:00:00Z'); // UTC time (Colombia UTC-5 = UTC+5 for 00:00)
    
    const calculateTimeRemaining = () => {
      const now = new Date();
      const difference = launchDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        setIsLaunched(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      return { days, hours, minutes, seconds };
    };
    
    // Calcular inmediatamente
    setTimeRemaining(calculateTimeRemaining());
    
    // Actualizar cada segundo
    const interval = setInterval(() => {
      const remaining = calculateTimeRemaining();
      setTimeRemaining(remaining);
      
      if (remaining.days === 0 && remaining.hours === 0 && 
          remaining.minutes === 0 && remaining.seconds === 0) {
        setIsLaunched(true);
        clearInterval(interval);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section className="pt-16 md:pt-20">
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        {/* Video para móvil */}
        {isMobile && (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/video_banner_mobile.mp4" type="video/mp4" />
            Tu navegador no soporta videos HTML5.
          </video>
        )}
        
        {/* Video para escritorio */}
        {!isMobile && (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/video_banner_pc.mp4" type="video/mp4" />
            Tu navegador no soporta videos HTML5.
          </video>
        )}
        
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-white px-4">
          <motion.h2 
            className="text-3xl md:text-5xl mb-4 text-center font-['Helvetica_Neue',_sans-serif] max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Prepárate para el gran lanzamiento de nuestra colección verano
          </motion.h2>
          <motion.p 
            className="subheading text-lg md:text-xl mb-8 text-center max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Una colección que te conecta con lo natural, lo libre y lo nuestro, disponible a partir del 23 de agosto del 2025
          </motion.p>
          
          {!isLaunched ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4 md:gap-8 justify-center"
            >
              <div className="text-center">
                <div className="bg-black bg-opacity-50 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <div className="text-3xl md:text-5xl font-bold">{String(timeRemaining.days).padStart(2, '0')}</div>
                  <div className="text-sm md:text-base uppercase tracking-wider mt-1">Días</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-black bg-opacity-50 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <div className="text-3xl md:text-5xl font-bold">{String(timeRemaining.hours).padStart(2, '0')}</div>
                  <div className="text-sm md:text-base uppercase tracking-wider mt-1">Horas</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-black bg-opacity-50 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <div className="text-3xl md:text-5xl font-bold">{String(timeRemaining.minutes).padStart(2, '0')}</div>
                  <div className="text-sm md:text-base uppercase tracking-wider mt-1">Minutos</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-black bg-opacity-50 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <div className="text-3xl md:text-5xl font-bold">{String(timeRemaining.seconds).padStart(2, '0')}</div>
                  <div className="text-sm md:text-base uppercase tracking-wider mt-1">Segundos</div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link href="/shop">
                <Button className="btn bg-gold text-white px-8 py-3 text-lg uppercase tracking-wider hover:bg-opacity-90 transition-colors duration-300">
                  Explorar colección
                </Button>
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
