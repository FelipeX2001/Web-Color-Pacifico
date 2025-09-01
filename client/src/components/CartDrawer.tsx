import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const { cart, discountCode, removeFromCart, updateQuantity, clearCart, applyDiscountCode, removeDiscountCode } = useCart();
  const [total, setTotal] = useState<number>(0);
  const [discountCodeInput, setDiscountCodeInput] = useState<string>('');
  const [isApplyingDiscount, setIsApplyingDiscount] = useState<boolean>(false);
  
  // Fetch product details for cart items
  const { data: products } = useQuery({
    queryKey: ['/api/products'],
    enabled: isOpen,
  });
  
  const { data: colors } = useQuery({
    queryKey: ['/api/colors'],
    enabled: isOpen,
  });
  
  useEffect(() => {
    if (products && cart.items.length > 0) {
      const subtotal = cart.items.reduce((acc, item) => {
        const product = products.find((p: any) => p.id === item.productId);
        if (product) {
          return acc + (Number(product.price) * item.quantity);
        }
        return acc;
      }, 0);
      
      // Apply discount if available
      const discount = discountCode ? Number(discountCode.discountAmount) : 0;
      const finalTotal = Math.max(0, subtotal - discount);
      setTotal(finalTotal);
    } else {
      setTotal(0);
    }
  }, [cart.items, products, discountCode]);
  
  const handleIncreaseQuantity = (itemId: number) => {
    const item = cart.items.find(item => item.id === itemId);
    if (item) {
      updateQuantity(itemId, item.quantity + 1);
    }
  };
  
  const handleDecreaseQuantity = (itemId: number) => {
    const item = cart.items.find(item => item.id === itemId);
    if (item && item.quantity > 1) {
      updateQuantity(itemId, item.quantity - 1);
    } else if (item) {
      removeFromCart(itemId);
    }
  };
  
  const handleCheckout = () => {
    if (cart.items.length === 0) {
      toast({
        title: t('cart.empty'),
        description: t('cart.empty.message'),
        variant: "destructive"
      });
      return;
    }
    
    // Navigate to checkout page
    onClose();
  };
  
  const handleApplyDiscount = async () => {
    if (!discountCodeInput.trim()) {
      toast({
        title: t('cart.discount.required'),
        description: t('cart.discount.required.message'),
        variant: "destructive"
      });
      return;
    }
    
    setIsApplyingDiscount(true);
    const success = await applyDiscountCode(discountCodeInput.trim());
    if (success) {
      setDiscountCodeInput('');
    }
    setIsApplyingDiscount(false);
  };
  
  const handleRemoveDiscount = () => {
    removeDiscountCode();
  };
  
  const getProductName = (productId: number) => {
    if (!products) return "Loading...";
    const product = products.find((p: any) => p.id === productId);
    return product ? product.name : "Product not found";
  };
  
  const getProductPrice = (productId: number) => {
    if (!products) return 0;
    const product = products.find((p: any) => p.id === productId);
    return product ? Number(product.price) : 0;
  };
  
  const getProductImage = (productId: number) => {
    if (!products) return "";
    const product = products.find((p: any) => p.id === productId);
    return product ? product.imageUrl : "";
  };
  
  const getColorName = (colorId: number) => {
    if (!colors) return "";
    const color = colors.find((c: any) => c.id === colorId);
    return color ? color.name : "";
  };
  
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-xl z-50 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">{t('cart.title')} ({cart.items.length})</h3>
              <button 
                className="text-gray-600 hover:text-black transition-colors duration-300"
                onClick={onClose}
                aria-label={t('cart.close')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="flex-grow overflow-auto p-4">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBagIcon className="h-16 w-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 mb-4">{t('cart.empty')}</p>
                  <Button 
                    variant="outline" 
                    onClick={onClose}
                    className="btn uppercase"
                  >
                    {t('continue.shopping')}
                  </Button>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div key={item.id} className="flex mb-6 pb-6 border-b">
                    <div className="w-20 h-24 flex-shrink-0">
                      <img 
                        src={getProductImage(item.productId)} 
                        alt={getProductName(item.productId)} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="ml-4 flex-grow">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-bold">{getProductName(item.productId)}</h4>
                        <button 
                          className="text-gray-500 hover:text-black transition-colors duration-300"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={t('cart.remove.item')}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {getColorName(item.colorId)} / {item.size}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center border">
                          <button 
                            className="px-2 py-1 border-r hover:bg-gray-100 transition-colors duration-300"
                            onClick={() => handleDecreaseQuantity(item.id)}
                            aria-label={t('cart.decrease')}
                          >
                            -
                          </button>
                          <span className="px-4 py-1">{item.quantity}</span>
                          <button 
                            className="px-2 py-1 border-l hover:bg-gray-100 transition-colors duration-300"
                            onClick={() => handleIncreaseQuantity(item.id)}
                            aria-label={t('cart.increase')}
                          >
                            +
                          </button>
                        </div>
                        <p className="font-bold">${(getProductPrice(item.productId) * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {cart.items.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                {/* Discount Code Section */}
                {!discountCode && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">{t('cart.discount.code')}</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={discountCodeInput}
                        onChange={(e) => setDiscountCodeInput(e.target.value)}
                        placeholder={t('cart.discount.placeholder')}
                        className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                        onKeyPress={(e) => e.key === 'Enter' && handleApplyDiscount()}
                      />
                      <Button
                        onClick={handleApplyDiscount}
                        disabled={isApplyingDiscount}
                        className="px-4 py-2 bg-black text-white hover:bg-gray-800"
                      >
                        {isApplyingDiscount ? t('cart.discount.applying') : t('cart.discount.apply')}
                      </Button>
                    </div>
                  </div>
                )}
                
                {/* Applied Discount Code */}
                {discountCode && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium text-green-800">{t('cart.discount.applied')}: {discountCode.code}</p>
                        <p className="text-xs text-green-600">{t('cart.discount')} ${Number(discountCode.discountAmount).toLocaleString()}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleRemoveDiscount}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
                
                {/* Pricing Summary */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <p>{t('cart.subtotal')}</p>
                    <p className="font-medium">
                      ${cart.items.reduce((acc, item) => {
                        const product = products?.find((p: any) => p.id === item.productId);
                        return acc + (product ? Number(product.price) * item.quantity : 0);
                      }, 0).toLocaleString()}
                    </p>
                  </div>
                  
                  {discountCode && (
                    <div className="flex justify-between text-green-600">
                      <p>{t('cart.discount')} ({discountCode.code})</p>
                      <p>-${Number(discountCode.discountAmount).toLocaleString()}</p>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <p>{t('cart.total')}</p>
                    <p>${total.toLocaleString()}</p>
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-600">
                    <p>{t('cart.shipping')}</p>
                    <p>{t('cart.shipping.calculated')}</p>
                  </div>
                </div>
                
                <Link href="/epayco-checkout">
                  <Button 
                    className="btn w-full py-3 bg-black text-white uppercase mb-3 hover:bg-gold transition-colors duration-300"
                    onClick={handleCheckout}
                  >
                    {t('cart.checkout')}
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="btn w-full py-3 border border-black text-black uppercase hover:bg-gray-100 transition-colors duration-300"
                  onClick={onClose}
                >
                  {t('continue.shopping')}
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ShoppingBagIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  );
}
