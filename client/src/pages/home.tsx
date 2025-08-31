import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, MapPin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import InstagramSection from "@/components/InstagramSection";
import NewsletterSection from "@/components/NewsletterSection";
import { useCountdown } from "@/contexts/CountdownContext";

export default function Home() {
  const { isLaunched } = useCountdown();
  
  // Fetch categories
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
  });
  
  // Fetch featured products
  const { data: featuredProducts, isLoading: productsLoading } = useQuery({
    queryKey: ['/api/products/featured'],
  });
  
  // Fetch colors
  const { data: colors, isLoading: colorsLoading } = useQuery({
    queryKey: ['/api/colors'],
  });
  
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const isLoading = categoriesLoading || productsLoading || colorsLoading;
  
  return (
    <>
      <HeroSection />
      

      
      {/* Featured Products / Event Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {!isLaunched ? (
            // Event Information
            <>
              <h2 className="text-3xl md:text-4xl mb-2 text-center">EVENTO DE LANZAMIENTO</h2>
              <p className="subheading text-center text-gray-600 mb-10">Únete a nosotros para el gran lanzamiento</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
                {/* Event Image */}
                <div className="order-2 md:order-1">
                  <img 
                    src="/fotos/WhatsApp Image 2025-08-19 at 18.17.30_faa17a05.jpg" 
                    alt="Evento de lanzamiento Color Pacifico" 
                    className="w-full h-auto rounded-lg shadow-lg"
                  />
                </div>
                
                {/* Event Details */}
                <div className="order-1 md:order-2 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Sábado 30 | Hora: 8:00 PM</h3>
                  </div>
                  
                  <div>
                    <h4 className="text-xl font-semibold mb-3 flex items-center">
                      <MapPin className="mr-2 h-5 w-5 text-gold" />
                      Ubicación
                    </h4>
                    <p className="text-gray-700 mb-2">
                      <strong>La Azotea Gastrobar</strong>
                    </p>
                    <p className="text-gray-600 mb-1">
                      Av 6 # 16 - 08 Piso 4
                    </p>
                    <p className="text-gray-600 mb-4">
                      Granada, Cali, Valle del Cauca
                    </p>
                    
                    {/* Google Maps Embed */}
                    <div className="w-full h-64 rounded-lg overflow-hidden shadow-md">
                      <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.515684074874!2d-76.53666962515935!3d3.4673519964962446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e30a647f5e2d3a5%3A0x123456789abcdef!2sAv.%206%20%2316-08%2C%20Granada%2C%20Cali%2C%20Valle%20del%20Cauca!5e0!3m2!1ses!2sco!4v1737999999999"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 pt-4">
                    <a 
                      href="https://www.instagram.com/laazoteacali" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-700 hover:text-gold transition-colors"
                    >
                      <Instagram className="mr-2 h-5 w-5" />
                      @LAAZOTEACALI
                    </a>
                    <a 
                      href="https://www.instagram.com/colorpacifico" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-700 hover:text-gold transition-colors"
                    >
                      <Instagram className="mr-2 h-5 w-5" />
                      @COLORPACIFICO
                    </a>
                  </div>
                </div>
              </div>
            </>
          ) : (
            // Regular Featured Products
            <>
              <h2 className="text-3xl md:text-4xl mb-2 text-center">PRODUCTOS DESTACADOS</h2>
              <p className="subheading text-center text-gray-600 mb-10">Nuestros artículos más populares esta temporada</p>
              
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-gray-200 h-80 w-full mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {featuredProducts && featuredProducts.map((product: any) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      colors={colors && Array.isArray(colors) ? colors.filter((color: any) => 
                        product.colors.includes(color.id)
                      ) : []} 
                      useSecondImageFirst={true}
                    />
                  ))}
                </div>
              )}
              
              <div className="text-center mt-12">
                <Link href="/shop">
                  <Button variant="outline" className="btn inline-block px-8 py-3 border-2 border-black text-black uppercase hover:bg-black hover:text-white transition-colors duration-300 text-lg tracking-wider">
                    Ver Todos los Productos
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
      
      {/* Brand Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
              <img 
                src="/fotos/Fotos Extra/pacifico_foto.webp" 
                alt="Color Pacifico brand story" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl mb-6">NUESTRA HISTORIA</h2>
              <div className="h-1 w-16 bg-gold mb-6"></div>
              <p className="text-gray-700 mb-4">
                Color Pacífico nace desde la espuma del mar, el canto de una ballena y la fuerza de la costa.
              </p>
              <p className="text-gray-700 mb-4">
                No venimos de una gran historia, aún. Pero estamos aquí para contar una nueva.
              </p>
              <p className="text-gray-700 mb-4">
                Somos una marca de ropa inspirada en el Pacífico Colombiano —en su gente, su ritmo, su arte, y sobre todo, en su energía. Aunque nuestros colores sean blanco y negro, no lo confundas: no somos neutros. Somos contraste, fuerza, identidad.
              </p>
              <p className="text-gray-700 mb-4">
                Nuestros íconos y estampados hablan de ballenas que cruzan océanos, de olas que no se detienen, de cultura viva que merece ser vista. No nos disfrazamos de moda: usamos la moda para contar una historia que apenas empieza. La del orgullo de una región que inspira desde el primer tambor hasta el último atardecer.
              </p>
              <p className="text-gray-700 mb-6">
                Aquí no vendemos solo ropa. Vendemos un grito, una ola, una causa. Una forma de decir: el Pacífico está presente, y se viste de historia.
              </p>
              <Link href="/about">
                <Button className="btn inline-block px-6 py-2 bg-gold text-white uppercase hover:bg-opacity-90 transition-colors duration-300">
                  Saber Más
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <InstagramSection />
      <NewsletterSection />
    </>
  );
}
