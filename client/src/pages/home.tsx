import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import InstagramSection from "@/components/InstagramSection";
import NewsletterSection from "@/components/NewsletterSection";

export default function Home() {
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
      
      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl mb-10 text-center">CATEGORÍAS</h2>
          
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 h-64 md:h-80 w-full"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories && categories.map((category: any) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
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
                  colors={colors.filter((color: any) => 
                    product.colors.includes(color.id)
                  )} 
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
        </div>
      </section>
      
      {/* Brand Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
              <img 
                src="https://images.unsplash.com/photo-1517840901100-8179e982acb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=1200" 
                alt="Color Pacifico brand story" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl mb-6">NUESTRA HISTORIA</h2>
              <div className="h-1 w-16 bg-gold mb-6"></div>
              <p className="text-gray-700 mb-4">
                Color Pacífico nació de una pasión por el estilo de vida costero y un compromiso con la moda sostenible. Nuestros diseños capturan la esencia de los atardeceres en la playa, las olas del océano y el ambiente relajado pero sofisticado de la vida costera.
              </p>
              <p className="text-gray-700 mb-6">
                Cada pieza en nuestra colección está elaborada con atención al detalle y un enfoque en métodos de producción éticos. Utilizamos telas premium y trabajamos con artesanos que comparten nuestra visión de calidad y sostenibilidad.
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
