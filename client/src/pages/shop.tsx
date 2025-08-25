import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import ProductCard from "@/components/ProductCard";
import NewsletterSection from "@/components/NewsletterSection";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCountdown } from "@/contexts/CountdownContext";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue
} from "@/components/ui/select";

export default function Shop() {
  const [, params] = useRoute('/shop/:category');
  const categorySlug = params?.category;
  const { isLaunched } = useCountdown();
  
  const [sortOption, setSortOption] = useState("newest");
  
  // Fetch categories
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
  });
  
  // Fetch products
  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: categorySlug 
      ? ['/api/products/category', categorySlug] 
      : ['/api/products'],
  });
  
  // Fetch colors
  const { data: colors, isLoading: colorsLoading } = useQuery({
    queryKey: ['/api/colors'],
  });
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categorySlug]);
  
  const isLoading = categoriesLoading || productsLoading || colorsLoading;
  
  const getCategoryTitle = () => {
    if (categorySlug && categories) {
      const category = categories.find((cat: any) => cat.slug === categorySlug);
      return category ? category.name : 'Todos los Productos';
    }
    return 'Todos los Productos';
  };
  
  const getSortedProducts = () => {
    if (!products) return [];
    
    const productsCopy = [...products];
    
    switch (sortOption) {
      case "newest":
        return productsCopy; // Assuming the API returns newest first
      case "price-low-high":
        return productsCopy.sort((a, b) => Number(a.price) - Number(b.price));
      case "price-high-low":
        return productsCopy.sort((a, b) => Number(b.price) - Number(a.price));
      case "name-a-z":
        return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
      case "name-z-a":
        return productsCopy.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return productsCopy;
    }
  };
  
  // Show coming soon message if countdown is active
  if (!isLaunched) {
    return (
      <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">PRÓXIMAMENTE</h1>
          <p className="text-xl text-gray-600 mb-8">
            Nuestra tienda estará disponible después del evento de lanzamiento
          </p>
          <p className="text-lg text-gray-700 mb-8">
            <strong>30 de agosto del 2025 a las 8:00 PM</strong>
          </p>
          <Link href="/">
            <Button className="btn bg-gold text-white px-8 py-3 uppercase tracking-wider hover:bg-opacity-90 transition-colors duration-300">
              Volver al Inicio
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">{getCategoryTitle()}</h1>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          {/* Filter by category on mobile */}
          <div className="w-full md:w-auto mb-4 md:mb-0">
            <Select
              value={categorySlug || "all"}
              onValueChange={(value) => {
                if (value === "all") {
                  window.location.href = "/shop";
                } else {
                  window.location.href = `/shop/${value}`;
                }
              }}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filtrar por Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los Productos</SelectItem>
                {categories && categories.map((category: any) => (
                  <SelectItem key={category.id} value={category.slug}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Sort options */}
          <div className="w-full md:w-auto">
            <Select
              value={sortOption}
              onValueChange={setSortOption}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Más recientes</SelectItem>
                <SelectItem value="price-low-high">Precio: Menor a Mayor</SelectItem>
                <SelectItem value="price-high-low">Precio: Mayor a Menor</SelectItem>
                <SelectItem value="name-a-z">Nombre: A a Z</SelectItem>
                <SelectItem value="name-z-a">Nombre: Z a A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-80 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {getSortedProducts().map((product: any) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                colors={colors.filter((color: any) => 
                  product.colors.includes(color.id)
                )} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl mb-4">No se encontraron productos</h3>
            <p className="text-gray-600">
              Intenta con otra categoría o vuelve más tarde para ver nuevas llegadas.
            </p>
          </div>
        )}
      </div>
      
      <NewsletterSection />
    </div>
  );
}
