import { useEffect } from "react";
import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";
import NewsletterSection from "@/components/NewsletterSection";

export default function About() {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-16">
        <Link href="/" className="inline-flex items-center text-sm mb-8 hover:text-gold">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Volver al Inicio
        </Link>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center">NOSOTROS</h1>
        
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="md:w-1/2">
            <img 
              src="/fotos/Fotos Extra/pacifico_foto.webp" 
              alt="Color Pacífico - Nuestra historia" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          
          <div className="md:w-1/2 space-y-6">
            <p className="text-lg">
              Color Pacífico nace desde la espuma del mar, el canto de una ballena y la fuerza de la costa.
            </p>
            <p className="text-lg">
              No venimos de una gran historia, aún. Pero estamos aquí para contar una nueva.
            </p>
            <p className="text-lg">
              Somos una marca de ropa inspirada en el Pacífico Colombiano —en su gente, su ritmo, su arte, y sobre todo, en su energía. Aunque nuestros colores sean blanco y negro, no lo confundas: no somos neutros. Somos contraste, fuerza, identidad.
            </p>
            <p className="text-lg">
              Nuestros íconos y estampados hablan de ballenas que cruzan océanos, de olas que no se detienen, de cultura viva que merece ser vista. No nos disfrazamos de moda: usamos la moda para contar una historia que apenas empieza. La del orgullo de una región que inspira desde el primer tambor hasta el último atardecer.
            </p>
            <p className="text-lg">
              Aquí no vendemos solo ropa. Vendemos un grito, una ola, una causa. Una forma de decir: el Pacífico está presente, y se viste de historia.
            </p>
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto bg-gray-100 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-center">NUESTRA MISIÓN</h2>
          <p className="text-center mb-6">
            Crear prendas que representan el espíritu y la cultura del Pacífico Colombiano, 
            utilizando métodos de producción sostenibles y éticos que respetan tanto 
            al medio ambiente como a las comunidades locales.
          </p>
          
          <h2 className="text-2xl font-bold mb-4 text-center mt-10">NUESTROS VALORES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="font-bold mb-2">Autenticidad</h3>
              <p>Representamos con orgullo y respeto la riqueza cultural del Pacífico.</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Sostenibilidad</h3>
              <p>Comprometidos con procesos de producción éticos y respetuosos con el entorno.</p>
            </div>
            <div>
              <h3 className="font-bold mb-2">Comunidad</h3>
              <p>Apoyamos e involucramos a las comunidades locales en nuestro crecimiento.</p>
            </div>
          </div>
        </div>
      </div>
      
      <NewsletterSection />
    </div>
  );
}