import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Product, Color } from "@shared/schema";
import ColorSelector from "./ColorSelector";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Omit<Product, 'imageUrls'> & { imageUrls?: string[] };
  colors: Color[];
}

export default function ProductCard({ product, colors }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [selectedColorId, setSelectedColorId] = useState<number>(
    colors.length > 0 ? colors[0].id : 0
  );
  
  const handleColorSelect = (colorId: number) => {
    setSelectedColorId(colorId);
  };
  
  const handleAddToCart = () => {
    if (selectedColorId === 0) {
      toast({
        title: "Please select a color",
        variant: "destructive"
      });
      return;
    }
    
    addToCart({
      productId: product.id,
      colorId: selectedColorId,
      quantity: 1,
      size: "M", // Default size
    });
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };
  
  return (
    <div className="product-card group">
      <div className="mb-4 overflow-hidden relative">
        <Link href={`/product/${product.slug}`}>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="product-image w-full h-80 object-cover"
          />
          {product.isNew && (
            <div className="absolute top-2 right-2 bg-gold text-white text-sm font-bold px-2 py-1">
              NEW
            </div>
          )}
        </Link>
      </div>
      <div className="flex justify-between items-start mb-2">
        <div>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-bold text-lg">{product.name}</h3>
          </Link>
          <p className="text-gray-700">${Number(product.price).toFixed(2)}</p>
        </div>
        <ColorSelector 
          colors={colors} 
          selectedColorId={selectedColorId} 
          onSelectColor={handleColorSelect} 
        />
      </div>
      <Button 
        className="btn w-full py-2 bg-black text-white uppercase hover:bg-gold transition-colors duration-300"
        onClick={handleAddToCart}
      >
        Add to Cart
      </Button>
    </div>
  );
}
