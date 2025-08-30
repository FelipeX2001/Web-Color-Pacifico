import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { InsertCartItem, CartItem } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { queryClient } from '@/lib/queryClient';

interface DiscountCode {
  id: number;
  code: string;
  discountAmount: string;
  isActive: boolean;
  description?: string;
}

interface CartContextType {
  cart: {
    id: string;
    items: CartItem[];
  };
  discountCode: DiscountCode | null;
  addToCart: (item: Omit<InsertCartItem, 'cartId'>) => void;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  applyDiscountCode: (code: string) => Promise<boolean>;
  removeDiscountCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast();
  const [cart, setCart] = useState<{ id: string; items: CartItem[] }>({
    id: '',
    items: [],
  });
  const [discountCode, setDiscountCode] = useState<DiscountCode | null>(null);
  
  // Initialize cart and discount code from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      const cartId = localStorage.getItem('cartId') || generateCartId();
      const storedCart = localStorage.getItem('cart');
      const storedDiscountCode = localStorage.getItem('discountCode');
      
      if (storedCart) {
        try {
          const parsedCart = JSON.parse(storedCart);
          setCart({ id: cartId, items: parsedCart });
        } catch (error) {
          console.error('Failed to parse cart from localStorage:', error);
          setCart({ id: cartId, items: [] });
        }
      } else {
        setCart({ id: cartId, items: [] });
        localStorage.setItem('cartId', cartId);
      }
      
      if (storedDiscountCode) {
        try {
          const parsedDiscountCode = JSON.parse(storedDiscountCode);
          setDiscountCode(parsedDiscountCode);
        } catch (error) {
          console.error('Failed to parse discount code from localStorage:', error);
          localStorage.removeItem('discountCode');
        }
      }
    };
    
    loadCart();
  }, []);
  
  // Update localStorage when cart or discount code changes
  useEffect(() => {
    if (cart.id) {
      localStorage.setItem('cartId', cart.id);
      localStorage.setItem('cart', JSON.stringify(cart.items));
    }
  }, [cart]);
  
  useEffect(() => {
    if (discountCode) {
      localStorage.setItem('discountCode', JSON.stringify(discountCode));
    } else {
      localStorage.removeItem('discountCode');
    }
  }, [discountCode]);
  
  const generateCartId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  };
  
  const addToCart = async (item: Omit<InsertCartItem, 'cartId'>) => {
    try {
      // Check if the item already exists in cart
      const existingItemIndex = cart.items.findIndex(
        (i) => i.productId === item.productId && i.colorId === item.colorId && i.size === item.size
      );
      
      if (existingItemIndex !== -1) {
        // Update quantity if item exists
        const updatedItems = [...cart.items];
        updatedItems[existingItemIndex].quantity += item.quantity;
        
        setCart({
          ...cart,
          items: updatedItems,
        });
      } else {
        // Add new item
        const newItem: CartItem = {
          id: cart.items.length > 0 ? Math.max(...cart.items.map(i => i.id)) + 1 : 1,
          cartId: cart.id,
          ...item,
        };
        
        setCart({
          ...cart,
          items: [...cart.items, newItem],
        });
      }
      
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      toast({
        title: 'Error',
        description: 'Failed to add item to cart. Please try again.',
        variant: 'destructive',
      });
    }
  };
  
  const removeFromCart = (itemId: number) => {
    try {
      setCart({
        ...cart,
        items: cart.items.filter((item) => item.id !== itemId),
      });
      
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    } catch (error) {
      console.error('Failed to remove item from cart:', error);
      toast({
        title: 'Error',
        description: 'Failed to remove item from cart. Please try again.',
        variant: 'destructive',
      });
    }
  };
  
  const updateQuantity = (itemId: number, quantity: number) => {
    try {
      if (quantity < 1) return;
      
      setCart({
        ...cart,
        items: cart.items.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      });
      
      queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    } catch (error) {
      console.error('Failed to update item quantity:', error);
      toast({
        title: 'Error',
        description: 'Failed to update item quantity. Please try again.',
        variant: 'destructive',
      });
    }
  };
  
  const clearCart = () => {
    setCart({
      ...cart,
      items: [],
    });
    
    queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
  };
  
  const applyDiscountCode = async (code: string): Promise<boolean> => {
    try {
      const response = await apiRequest('/api/discount/validate', {
        method: 'POST',
        body: JSON.stringify({ code }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const validDiscountCode = await response.json();
        setDiscountCode(validDiscountCode);
        toast({
          title: "Código aplicado",
          description: `¡Descuento de $${Number(validDiscountCode.discountAmount).toLocaleString()} aplicado!`,
        });
        return true;
      } else {
        const error = await response.json();
        toast({
          title: "Código inválido",
          description: error.message || "El código de descuento no es válido",
          variant: "destructive",
        });
        return false;
      }
    } catch (error) {
      console.error('Failed to apply discount code:', error);
      toast({
        title: 'Error',
        description: 'No se pudo aplicar el código de descuento. Inténtalo de nuevo.',
        variant: 'destructive',
      });
      return false;
    }
  };
  
  const removeDiscountCode = () => {
    setDiscountCode(null);
    toast({
      title: "Código removido",
      description: "El código de descuento ha sido removido",
    });
  };
  
  return (
    <CartContext.Provider
      value={{
        cart,
        discountCode,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyDiscountCode,
        removeDiscountCode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
