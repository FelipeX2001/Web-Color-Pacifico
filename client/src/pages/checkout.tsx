import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, CreditCard } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Checkout() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { cart, discountCode, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Fetch product details for cart items
  const { data: products } = useQuery({
    queryKey: ['/api/products'],
  });
  
  // Fetch colors
  const { data: colors } = useQuery({
    queryKey: ['/api/colors'],
  });
  
  // Calculate totals
  const subtotal = products 
    ? cart.items.reduce((acc, item) => {
        const product = products.find((p: any) => p.id === item.productId);
        return acc + (product ? Number(product.price) * item.quantity : 0);
      }, 0)
    : 0;
    
  // Apply discount if available
  const discount = discountCode ? Number(discountCode.discountAmount) : 0;
  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotalAfterDiscount > 100000 ? 0 : 10000; // Free shipping over $100,000 COP
  const total = subtotalAfterDiscount + shipping;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.items.length === 0) {
      toast({
        title: t('checkout.empty.cart'),
        description: t('cart.empty.message'),
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate payment processing
    setTimeout(() => {
      toast({
        title: "Order placed successfully!",
        description: "Thank you for your purchase.",
      });
      clearCart();
      setIsSubmitting(false);
      window.location.href = "/";
    }, 1500);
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
  
  const getColorName = (colorId: number) => {
    if (!colors) return "";
    const color = colors.find((c: any) => c.id === colorId);
    return color ? color.name : "";
  };
  
  return (
    <div className="pt-20 md:pt-24 bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Link href="/shop" className="inline-flex items-center text-sm mb-6 hover:text-gold">
          <ChevronLeft className="h-4 w-4 mr-1" />
          {t('checkout.continue.shopping')}
        </Link>
        
        <h1 className="text-3xl font-bold mb-8">{t('checkout.title')}</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit}>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>{t('checkout.shipping')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">{t('checkout.first.name')}</Label>
                      <Input id="firstName" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">{t('checkout.last.name')}</Label>
                      <Input id="lastName" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('checkout.email')}</Label>
                    <Input id="email" type="email" required />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('checkout.phone')}</Label>
                    <Input id="phone" type="tel" required />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">{t('checkout.address')}</Label>
                    <Input id="address" required />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">{t('checkout.city')}</Label>
                      <Select>
                        <SelectTrigger id="city">
                          <SelectValue placeholder={t('checkout.select.city')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cali">Cali</SelectItem>
                          <SelectItem value="buenaventura">Buenaventura</SelectItem>
                          <SelectItem value="tumaco">Tumaco</SelectItem>
                          <SelectItem value="quibdo">Quibdó</SelectItem>
                          <SelectItem value="bogota">Bogotá</SelectItem>
                          <SelectItem value="medellin">Medellín</SelectItem>
                          <SelectItem value="barranquilla">Barranquilla</SelectItem>
                          <SelectItem value="cartagena">Cartagena</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">{t('checkout.department')}</Label>
                      <Select>
                        <SelectTrigger id="state">
                          <SelectValue placeholder={t('checkout.select.department')} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="valle-del-cauca">Valle del Cauca</SelectItem>
                          <SelectItem value="choco">Chocó</SelectItem>
                          <SelectItem value="narino">Nariño</SelectItem>
                          <SelectItem value="cauca">Cauca</SelectItem>
                          <SelectItem value="cundinamarca">Cundinamarca</SelectItem>
                          <SelectItem value="antioquia">Antioquia</SelectItem>
                          <SelectItem value="atlantico">Atlántico</SelectItem>
                          <SelectItem value="bolivar">Bolívar</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">{t('checkout.postal.code')}</Label>
                      <Input id="zip" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="country">{t('checkout.country')}</Label>
                    <Select defaultValue="CO">
                      <SelectTrigger id="country">
                        <SelectValue placeholder={t('checkout.select.country')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CO">Colombia</SelectItem>
                        <SelectItem value="US">Estados Unidos</SelectItem>
                        <SelectItem value="MX">México</SelectItem>
                        <SelectItem value="PE">Perú</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>{t('checkout.payment')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">{t('checkout.card.number')}</Label>
                    <div className="flex">
                      <Input id="cardNumber" placeholder="1234 5678 9012 3456" required />
                      <CreditCard className="ml-2 h-5 w-5 self-center text-gray-400" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">{t('checkout.expiry.date')}</Label>
                      <Input id="expiry" placeholder="MM/AA" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">{t('checkout.cvc')}</Label>
                      <Input id="cvc" placeholder="123" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="nameOnCard">{t('checkout.name.on.card')}</Label>
                    <Input id="nameOnCard" required />
                  </div>
                </CardContent>
              </Card>
              
              <Button 
                type="submit" 
                className="btn w-full py-3 bg-black text-white uppercase hover:bg-gold transition-colors duration-300"
                disabled={isSubmitting || cart.items.length === 0}
              >
                {isSubmitting ? t('checkout.processing') : t('checkout.place.order')}
              </Button>
            </form>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <Card>
              <CardHeader>
                <CardTitle>{t('checkout.summary')}</CardTitle>
                <CardDescription>
                  {cart.items.length} {cart.items.length === 1 ? t('checkout.item') : t('checkout.items')} {t('checkout.in.cart')}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {cart.items.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-gray-500 mb-4">{t('checkout.empty.cart')}</p>
                    <Link href="/shop">
                      <Button variant="outline">{t('checkout.continue.shopping')}</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.items.map((item) => (
                      <div key={item.id} className="flex justify-between py-2">
                        <div>
                          <p className="font-medium">{getProductName(item.productId)}</p>
                          <p className="text-sm text-gray-500">
                            {getColorName(item.colorId)} / {item.size} / Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">
                          ${(getProductPrice(item.productId) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                    
                    <Separator />
                    
                    <div className="flex justify-between">
                      <p>{t('cart.subtotal')}</p>
                      <p className="font-medium">${subtotal.toLocaleString()}</p>
                    </div>
                    
                    {discountCode && (
                      <div className="flex justify-between text-green-600">
                        <p>{t('cart.discount')} ({discountCode.code})</p>
                        <p>-${Number(discountCode.discountAmount).toLocaleString()}</p>
                      </div>
                    )}
                    
                    <div className="flex justify-between">
                      <p>{t('cart.shipping')}</p>
                      <p className="font-medium">
                        {shipping === 0 ? t('free') : `$${shipping.toLocaleString()}`}
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between">
                      <p className="font-bold">{t('cart.total')}</p>
                      <p className="font-bold">${total.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex flex-col space-y-2">
                <p className="text-sm text-gray-500 w-full">
                  {t('checkout.free.shipping')}
                </p>
                {discountCode && (
                  <div className="p-2 bg-green-50 border border-green-200 rounded text-sm text-green-800 w-full">
                    <strong>{t('checkout.code.applied')}:</strong> {discountCode.code} - {t('checkout.discount.amount')} ${Number(discountCode.discountAmount).toLocaleString()}
                  </div>
                )}
                <p className="text-sm text-gray-500 w-full">
                  {t('checkout.return.policy')}
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
