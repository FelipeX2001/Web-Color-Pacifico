import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { ChevronLeft, Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { useCountdown } from "@/contexts/CountdownContext";
import ColorSelector from "@/components/ColorSelector";
import NewsletterSection from "@/components/NewsletterSection";
import ProductCard from "@/components/ProductCard";
import { Product as ProductType, Color } from "@shared/schema";

export default function ProductPage() {
  const [, params] = useRoute('/product/:slug');
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { isLaunched } = useCountdown();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedColorId, setSelectedColorId] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedImage, setSelectedImage] = useState('');
  
  // Fetch product details
  const { data: product, isLoading: productLoading } = useQuery<ProductType>({
    queryKey: [`/api/products/slug/${params?.slug}`],
    enabled: !!params?.slug,
  });
  
  // Fetch colors
  const { data: colors, isLoading: colorsLoading } = useQuery<Color[]>({
    queryKey: ['/api/colors'],
  });
  
  // Fetch related products
  const { data: relatedProducts, isLoading: relatedLoading } = useQuery<ProductType[]>({
    queryKey: [`/api/products/related/${product?.categoryId}`],
    enabled: !!product?.categoryId,
  });
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);
  
  useEffect(() => {
    if (product) {
      setSelectedImage(product.imageUrl);
      
      if (colors && colors.length > 0) {
        setSelectedColorId(colors[0].id);
      }
    }
  }, [product, colors]);
  
  const handleAddToCart = () => {
    if (!product) return;
    
    if (selectedColorId === 0) {
      toast({
        title: "Por favor selecciona un color",
        variant: "destructive",
      });
      return;
    }
    
    addToCart({
      productId: product.id,
      colorId: selectedColorId,
      quantity: quantity,
      size: selectedSize,
    });
    
    toast({
      title: "Añadido al carrito",
      description: `${product.name} ha sido añadido a tu carrito.`,
    });
  };
  
  const handleColorSelect = (colorId: number) => {
    setSelectedColorId(colorId);
    
    // Cambiar la imagen según el color seleccionado
    if (product) {
      // Encontrar el índice del color seleccionado en el array de colores
      const colorIndex = colors?.findIndex(c => c.id === colorId) || 0;
      
      // Si tenemos imágenes disponibles para este producto
      if (product.imageUrls && product.imageUrls.length > 0 && colorIndex >= 0) {
        // Si el índice del color está dentro del rango de imágenes disponibles
        if (colorIndex < product.imageUrls.length) {
          setSelectedImage(product.imageUrls[colorIndex]);
        } else if (colorIndex === 0 && product.imageUrl) {
          setSelectedImage(product.imageUrl);
        }
      } else if (colorIndex === 0 && product.imageUrl) {
        setSelectedImage(product.imageUrl);
      }
    }
  };
  
  const handleQuantityChange = (action: 'increase' | 'decrease') => {
    if (action === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };
  
  const getProductColors = () => {
    if (!colors || !product) return [];
    
    // Definir cuántos botones necesitamos basados en el número de imágenes disponibles
    let numberOfImages = 0;
    
    if (product.imageUrls) {
      numberOfImages = product.imageUrls.length;
    }
    
    // Devolver solo la cantidad de colores que corresponde al número de imágenes
    return colors.slice(0, numberOfImages);
  };
  
  const isLoading = productLoading || colorsLoading;
  
  // Mantenemos la estructura completa incluso durante la carga
  // pero mostramos skeletons en los lugares apropiados
  const renderProductContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <div className="mb-4 flex items-center justify-center" style={{ minHeight: "500px" }}>
              <Skeleton className="h-[500px] w-full aspect-square object-contain" />
            </div>
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <span className="text-sm font-medium mr-2">Vistas del producto</span>
              </div>
              <div className="flex space-x-2">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="w-7 h-7 rounded-full" />
                ))}
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-6 w-1/3 mb-6" />
            
            <Skeleton className="h-20 w-full mb-6" />
            
            <div className="mb-6">
              <Skeleton className="h-6 w-1/4 mb-2" />
              <div className="flex flex-wrap gap-2">
                {["S", "M", "L", "XL"].map((_, i) => (
                  <Skeleton key={i} className="w-10 h-10" />
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <Skeleton className="h-6 w-1/4 mb-2" />
              <Skeleton className="h-10 w-full" />
            </div>
            
            <Skeleton className="h-12 w-full mb-6" />
            
            <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-full" />
            </div>
          </div>
        </div>
      );
    }
    
    if (!product) {
      return (
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold mb-4">Producto No Encontrado</h1>
          <p className="mb-8">El producto que buscas no existe o ha sido eliminado.</p>
          <Link href="/shop">
            <Button>Continuar Comprando</Button>
          </Link>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col md:flex-row gap-8">
        {/* Product Images */}
        <div className="md:w-1/2">
          <div className="mb-4">
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-auto object-contain"
            />
          </div>
          
          {/* Imagen Selector Buttons */}
          <div className="mb-6">
            <div className="flex items-center mb-2">
              <span className="text-sm font-medium mr-2">Vistas del producto</span>
            </div>
            <ColorSelector 
              colors={getProductColors()} 
              selectedColorId={selectedColorId} 
              onSelectColor={handleColorSelect} 
            />
          </div>
        </div>
        
        {/* Product Info */}
        <div className="md:w-1/2">
          <h1 className="text-2xl font-bold tracking-wide uppercase mb-2">{product.name}</h1>
          <p className="text-2xl mb-6">${parseInt(product.price).toLocaleString()}</p>
          
          <div className="mb-6">
            <p className="text-gray-700">
              Camiseta efecto lavado con bolsillo y logo bordado, de algodón 100% orgánico y corte oversize.
            </p>
            <p className="text-gray-700 mt-1">{product.description}</p>
          </div>
          
          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="block text-sm font-medium mb-2">TALLA</h3>
            <div className="flex flex-wrap gap-2">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className={`w-10 h-10 flex items-center justify-center border ${
                    selectedSize === size 
                      ? 'bg-black text-white border-black' 
                      : 'border-gray-300 hover:border-black'
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="text-sm mt-4">
              Camiseta efecto lavado con bolsillo y logo bordado, de algodón 100% orgánico y corte oversize.
            </p>
          </div>
          
          {/* Quantity Selector */}
          <div className="mb-6">
            <h3 className="block text-sm font-medium mb-2">CANTIDAD</h3>
            <div className="flex items-center border border-gray-300">
              <button 
                className="px-4 py-2 text-xl border-r border-gray-300"
                onClick={() => handleQuantityChange('decrease')}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="flex-1 text-center py-2">{quantity}</span>
              <button 
                className="px-4 py-2 text-xl border-l border-gray-300"
                onClick={() => handleQuantityChange('increase')}
              >
                +
              </button>
            </div>
          </div>
          
          {/* Add to Cart Button */}
          <Button 
            className="w-full py-4 bg-black text-white uppercase mb-6 hover:bg-opacity-90 transition-all duration-300 font-medium tracking-wider"
            onClick={handleAddToCart}
          >
            AGREGAR AL CARRITO
          </Button>
          
          {/* Additional Information */}
          <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
            <div className="flex items-center">
              <span className="font-medium mr-2">Material:</span>
              <span>Algodón peruano 310</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium mr-2">Envío:</span>
              <span className="text-green-600">Gratis a todo el país</span>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Temporarily allow access to products during testing
  // if (!isLaunched) {
  //   return (
  //     <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center">
  //       <div className="container mx-auto px-4 text-center">
  //         <h1 className="text-4xl md:text-5xl font-bold mb-4">PRÓXIMAMENTE</h1>
  //         <p className="text-xl text-gray-600 mb-8">
  //           Nuestros productos estarán disponibles después del evento de lanzamiento
  //         </p>
  //         <p className="text-lg text-gray-700 mb-8">
  //           <strong>30 de agosto del 2025 a las 8:00 PM</strong>
  //         </p>
  //         <Link href="/">
  //           <Button className="btn bg-gold text-white px-8 py-3 uppercase tracking-wider hover:bg-opacity-90 transition-colors duration-300">
  //             Volver al Inicio
  //           </Button>
  //         </Link>
  //       </div>
  //     </div>
  //   );
  // }
  
  return (
    <div className="pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-8">
        <Link href="/shop" className="inline-flex items-center text-sm mb-4 hover:text-gold">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Volver a la Tienda
        </Link>
        
        {renderProductContent()}
        
        {/* Related Products */}
        {!relatedLoading && relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">También Te Puede Gustar</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct) => {
                // Filtrar los colores para mostrar solo la cantidad necesaria según las imágenes disponibles
                const productColors = (colors || []).slice(0, (relatedProduct.imageUrls?.length || 0));
                
                return (
                  <ProductCard 
                    key={relatedProduct.id} 
                    product={{
                      ...relatedProduct,
                      imageUrls: relatedProduct.imageUrls || []
                    }} 
                    colors={productColors} 
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
      
      <NewsletterSection />
    </div>
  );
}
