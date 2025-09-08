import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { Product, Color } from "@shared/schema";
import ColorSelector from "./ColorSelector";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProductCardProps {
  product: Omit<Product, 'imageUrls'> & { imageUrls?: string[] };
  colors: Color[];
  useSecondImageFirst?: boolean;
}

export default function ProductCard({ product, colors, useSecondImageFirst = false }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [selectedColorId, setSelectedColorId] = useState<number>(
    colors.length > 0 ? colors[0].id : 0
  );
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [currentImageUrl, setCurrentImageUrl] = useState<string>(product.imageUrl);
  
  // Esta función actualiza la imagen según el color (perspectiva) seleccionado
  const handleColorSelect = (colorId: number) => {
    setSelectedColorId(colorId);
    
    // Encontrar el índice del color seleccionado en el array de colores
    const colorIndex = colors.findIndex(color => color.id === colorId);
    
    // Si tenemos imágenes disponibles para este producto y el color existe
    if (product.imageUrls && product.imageUrls.length > 0 && colorIndex >= 0) {
      // Si el índice del color está dentro del rango de imágenes disponibles
      if (colorIndex < product.imageUrls.length) {
        setCurrentImageIndex(colorIndex);
        setCurrentImageUrl(product.imageUrls[colorIndex]);
      }
    } else if (colorIndex === 0 && product.imageUrl) {
      // Para el primer color, mostrar la imagen principal si no hay otras
      setCurrentImageUrl(product.imageUrl);
    }
  };

  // Función para alternar entre las imágenes disponibles (frontal/trasera)
  const toggleImageView = (e: React.MouseEvent) => {
    e.preventDefault(); // Evitar navegación del link
    e.stopPropagation(); // Evitar que se propague al link padre
    
    if (product.imageUrls && product.imageUrls.length > 1) {
      const nextIndex = (currentImageIndex + 1) % product.imageUrls.length;
      setCurrentImageIndex(nextIndex);
      setCurrentImageUrl(product.imageUrls[nextIndex]);
    }
  };
  
  // Inicializar la imagen cuando cambia el producto
  useEffect(() => {
    if (product.imageUrls && product.imageUrls.length > 0) {
      // Si useSecondImageFirst es true y hay al menos 2 imágenes, usar la segunda
      const initialIndex = (useSecondImageFirst && product.imageUrls.length > 1) ? 1 : 0;
      setCurrentImageUrl(product.imageUrls[initialIndex]);
      setCurrentImageIndex(initialIndex);
    } else if (product.imageUrl) {
      setCurrentImageUrl(product.imageUrl);
    } else {
      // Si no hay imágenes, podemos establecer una imagen por defecto
      console.warn('Producto sin imágenes:', product.name);
    }
  }, [product, useSecondImageFirst]);
  
  const handleAddToCart = () => {
    if (selectedColorId === 0) {
      toast({
        title: t('products.select.size'),
        variant: "destructive"
      });
      return;
    }
    
    addToCart({
      productId: product.id,
      colorId: selectedColorId,
      quantity: 1,
      size: "M", // Talla por defecto
    });
    
    toast({
      title: t('products.added.cart'),
      description: `${product.name} ha sido añadido a tu carrito.`,
    });
  };
  
  return (
    <div className="product-card group">
      <div className="mb-4 overflow-hidden relative group">
        <Link href={`/product/${product.slug}`}>
          <img 
            src={currentImageUrl} 
            alt={product.name} 
            className="product-image w-full object-contain transition-all duration-300"
          />
          {product.isNew && (
            <div className="absolute top-2 right-2 bg-gold text-white text-sm font-bold px-2 py-1">
              {t('products.new')}
            </div>
          )}
        </Link>
        
        {/* Botones para alternar vista de imagen */}
        {product.imageUrls && product.imageUrls.length > 1 && (
          <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (product.imageUrls && product.imageUrls.length > 1) {
                  const prevIndex = currentImageIndex === 0 ? product.imageUrls.length - 1 : currentImageIndex - 1;
                  setCurrentImageIndex(prevIndex);
                  setCurrentImageUrl(product.imageUrls[prevIndex]);
                }
              }}
              className="bg-black bg-opacity-60 hover:bg-opacity-80 text-white rounded-full p-2 mb-1 transition-all duration-300 hover:scale-110 block"
              aria-label="Imagen anterior"
              title="Ver imagen anterior"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (product.imageUrls && product.imageUrls.length > 1) {
                  const nextIndex = (currentImageIndex + 1) % product.imageUrls.length;
                  setCurrentImageIndex(nextIndex);
                  setCurrentImageUrl(product.imageUrls[nextIndex]);
                }
              }}
              className="bg-black bg-opacity-60 hover:bg-opacity-80 text-white rounded-full p-2 transition-all duration-300 hover:scale-110 block"
              aria-label="Imagen siguiente"
              title="Ver imagen siguiente"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
      <div className="flex justify-between items-start mb-2">
        <div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-bold text-lg">{product.name}</h3>
          </Link>
          <p className="text-gray-700">$189.900</p>
        </div>
        <ColorSelector 
          colors={colors} 
          selectedColorId={selectedColorId} 
          onSelectColor={handleColorSelect} 
        />
      </div>
      <Button 
        className="btn w-full py-3 bg-black text-white uppercase hover:bg-opacity-90 transition-all duration-300 font-medium tracking-wider"
        onClick={handleAddToCart}
      >
        {t('products.add.cart')}
      </Button>
    </div>
  );
}
