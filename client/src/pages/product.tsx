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
import ColorSelector from "@/components/ColorSelector";
import NewsletterSection from "@/components/NewsletterSection";
import ProductCard from "@/components/ProductCard";

export default function Product() {
  const [, params] = useRoute('/product/:slug');
  const { toast } = useToast();
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedColorId, setSelectedColorId] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedImage, setSelectedImage] = useState('');
  
  // Fetch product details
  const { data: product, isLoading: productLoading } = useQuery({
    queryKey: ['/api/products/slug', params?.slug],
    enabled: !!params?.slug,
  });
  
  // Fetch colors
  const { data: colors, isLoading: colorsLoading } = useQuery({
    queryKey: ['/api/colors'],
  });
  
  // Fetch related products
  const { data: relatedProducts, isLoading: relatedLoading } = useQuery({
    queryKey: ['/api/products/related', product?.categoryId],
    enabled: !!product?.categoryId,
  });
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);
  
  useEffect(() => {
    if (product) {
      setSelectedImage(product.imageUrl);
      
      if (product.colors && product.colors.length > 0 && colors) {
        setSelectedColorId(product.colors[0]);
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
  };
  
  const handleQuantityChange = (action: 'increase' | 'decrease') => {
    if (action === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };
  
  const getProductColors = () => {
    if (!colors || !product || !product.colors) return [];
    return colors.filter(c => product.colors.includes(c.id));
  };
  
  const isLoading = productLoading || colorsLoading;
  
  if (isLoading) {
    return (
      <div className="pt-20 md:pt-24 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <Skeleton className="h-[500px] w-full" />
            <div className="grid grid-cols-4 gap-2 mt-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          </div>
          <div className="md:w-1/2 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }
  
  if (!product) {
    return (
      <div className="pt-20 md:pt-24 container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Producto No Encontrado</h1>
        <p className="mb-8">El producto que buscas no existe o ha sido eliminado.</p>
        <Link href="/shop">
          <Button>Continuar Comprando</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className="pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-8">
        <Link href="/shop" className="inline-flex items-center text-sm mb-4 hover:text-gold">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Volver a la Tienda
        </Link>
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Product Images */}
          <div className="md:w-1/2">
            <div className="mb-4">
              <img 
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <button 
                onClick={() => setSelectedImage(product.imageUrl)}
                className={`border ${selectedImage === product.imageUrl ? 'border-gold' : 'border-gray-200'}`}
              >
                <img 
                  src={product.imageUrl} 
                  alt={`${product.name} thumbnail`} 
                  className="w-full h-24 object-cover"
                />
              </button>
              {product.imageUrls && product.imageUrls.map((imgUrl, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`border ${selectedImage === imgUrl ? 'border-gold' : 'border-gray-200'}`}
                >
                  <img 
                    src={imgUrl} 
                    alt={`${product.name} thumbnail ${idx + 1}`} 
                    className="w-full h-24 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
          
          {/* Product Info */}
          <div className="md:w-1/2">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-2xl mb-4">$189.900</p>
            
            <div className="mb-6">
              <p className="text-gray-700">{product.description}</p>
              <p className="text-green-600 font-semibold mt-2">Envío Gratis a todo el país</p>
              <p className="text-gray-700 mt-1">Algodón peruano 310</p>
            </div>
            
            {/* Color Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Color</label>
              <ColorSelector 
                colors={getProductColors()} 
                selectedColorId={selectedColorId} 
                onSelectColor={handleColorSelect} 
              />
            </div>
            
            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Talla</label>
              <Select
                value={selectedSize}
                onValueChange={setSelectedSize}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selecciona la talla" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">M</SelectItem>
                  <SelectItem value="L">L</SelectItem>
                  <SelectItem value="XL">XL</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Cantidad</label>
              <div className="flex items-center border w-32">
                <button 
                  className="px-3 py-2 border-r hover:bg-gray-100 transition-colors duration-300"
                  onClick={() => handleQuantityChange('decrease')}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="flex-1 text-center py-2">{quantity}</span>
                <button 
                  className="px-3 py-2 border-l hover:bg-gray-100 transition-colors duration-300"
                  onClick={() => handleQuantityChange('increase')}
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Add to Cart Button */}
            <Button 
              className="btn w-full py-3 bg-black text-white uppercase mb-4 hover:bg-gold transition-colors duration-300"
              onClick={handleAddToCart}
            >
              Añadir al Carrito
            </Button>
            
            {/* Wishlist and Share */}
            <div className="flex space-x-4 mb-6">
              <button className="flex items-center text-sm hover:text-gold">
                <Heart className="h-4 w-4 mr-1" />
                Añadir a Favoritos
              </button>
              <button className="flex items-center text-sm hover:text-gold">
                <Share2 className="h-4 w-4 mr-1" />
                Compartir
              </button>
            </div>
            
            {/* Product Details Tabs */}
            <Tabs defaultValue="details" className="mt-8">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="details">Detalles</TabsTrigger>
                <TabsTrigger value="shipping">Envío</TabsTrigger>
                <TabsTrigger value="returns">Devoluciones</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="text-sm text-gray-700">
                <p>Nuestro {product.name} está confeccionado con materiales premium diseñados para comodidad y estilo. La adición perfecta a tu guardarropa costero.</p>
                <ul className="list-disc pl-5 mt-2">
                  <li>100% algodón premium</li>
                  <li>Lavable a máquina</li>
                  <li>Producción ética</li>
                  <li>Ajuste regular</li>
                </ul>
              </TabsContent>
              <TabsContent value="shipping" className="text-sm text-gray-700">
                <p>Envío gratuito en todos los pedidos superiores a $50. La entrega estándar tarda de 3 a 5 días hábiles.</p>
                <p className="mt-2">Opciones de envío express disponibles al finalizar la compra.</p>
              </TabsContent>
              <TabsContent value="returns" className="text-sm text-gray-700">
                <p>Ofrecemos una política de devolución de 30 días para artículos no usados en su embalaje original.</p>
                <p className="mt-2">Consulta nuestra página de devoluciones para más detalles sobre cómo procesar tu devolución.</p>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        {/* Related Products */}
        {!relatedLoading && relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-8">También Te Puede Gustar</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {relatedProducts.slice(0, 4).map((relatedProduct: any) => (
                <ProductCard 
                  key={relatedProduct.id} 
                  product={relatedProduct} 
                  colors={colors.filter((color: any) => 
                    relatedProduct.colors.includes(color.id)
                  )} 
                />
              ))}
            </div>
          </div>
        )}
      </div>
      
      <NewsletterSection />
    </div>
  );
}
