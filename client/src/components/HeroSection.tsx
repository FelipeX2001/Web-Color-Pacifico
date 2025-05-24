import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

export default function HeroSection() {
  const isMobile = useIsMobile();
  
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
            className="text-4xl md:text-6xl mb-4 text-center font-['Helvetica_Neue',_sans-serif]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            COLECCIÓN VERANO
          </motion.h2>
          <motion.p 
            className="subheading text-lg md:text-xl mb-6 text-center max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Una colección que te conecta con lo natural, lo libre y lo nuestro
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link href="/shop">
              <Button className="btn bg-gold text-white px-8 py-3 text-lg uppercase tracking-wider hover:bg-opacity-90 transition-colors duration-300">
                Comprar Ahora
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
