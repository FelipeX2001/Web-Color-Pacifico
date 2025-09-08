import { useState, useEffect } from "react";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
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
import { ChevronLeft, CreditCard, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

// Helper function to create order
const createOrder = async (orderData: {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingCity: string;
  shippingAddress?: string;
  paymentMethod: string;
  totalAmount: number;
  discountAmount?: number;
  discountCode?: string;
  orderItems: any[];
  ePaycoReference?: string;
  ePaycoTransactionId?: string;
}) => {
  const response = await apiRequest("POST", "/api/orders", orderData);
  return response.json();
};

declare global {
  interface Window {
    ePayco: any;
  }
}

export default function EpaycoCheckout() {
  const { toast } = useToast();
  const { cart, discountCode, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    // Personal info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cellPhone: "",
    docType: "CC",
    docNumber: "",
    
    // Shipping info
    address: "",
    city: "",
    department: "",
    postalCode: "",
    country: "CO",
    
    // Card info
    cardNumber: "",
    expMonth: "",
    expYear: "",
    cvc: "",
    nameOnCard: ""
  });

  // Fetch product details
  const { data: products } = useQuery({
    queryKey: ['/api/products'],
  });

  // Calculate totals
  const subtotal = products 
    ? cart.items.reduce((acc, item) => {
        const product = products.find((p: any) => p.id === item.productId);
        return acc + (product ? Number(product.price) * item.quantity : 0);
      }, 0)
    : 0;
    
  const discount = discountCode ? Number(discountCode.discountAmount) : 0;
  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotalAfterDiscount > 100000 ? 0 : 10000;
  const total = subtotalAfterDiscount + shipping;

  // Load ePayco script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.epayco.co/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.items.length === 0) {
      toast({
        title: "Tu carrito está vacío",
        description: "Agrega productos antes de proceder al pago.",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Use ePayco checkout
      if (window.ePayco) {
        const handler = window.ePayco.checkout.configure({
          key: import.meta.env.VITE_EPAYCO_PUBLIC_KEY,
          test: true // Set to false for production
        });

        const data = {
          // Product info
          name: "Compra Color Pacífico",
          description: `${cart.items.length} productos`,
          invoice: `ORDER-${Date.now()}`,
          currency: "cop",
          amount: total.toString(),
          tax_base: subtotalAfterDiscount.toString(),
          tax: "0",
          tax_ico: "0",
          country: "co",
          lang: "es",
          
          // Integration type
          external: "true",
          
          // Response URLs
          response: `${window.location.origin}/payment-response`,
          confirmation: `${window.location.origin}/api/epayco/confirmation`,
          
          // Customer info
          name_billing: formData.firstName + " " + formData.lastName,
          address_billing: formData.address,
          type_doc_billing: formData.docType,
          mobilephone_billing: formData.cellPhone,
          number_doc_billing: formData.docNumber,
          email_billing: formData.email,
          
          // Extra data
          extra1: discountCode ? `Descuento: ${discountCode.code}` : "",
          extra2: `Envío: ${shipping}`,
          extra3: cart.items.map(item => {
            const product = products?.find((p: any) => p.id === item.productId);
            return `${product?.name || 'Producto'} x${item.quantity}`;
          }).join(", ")
        };

        handler.open(data);
        
        // Clear cart after opening checkout
        setTimeout(() => {
          clearCart();
        }, 2000);
      } else {
        // Fallback to direct API integration
        const tokenResponse = await apiRequest('POST', '/api/epayco/create-token', {
          cardNumber: formData.cardNumber.replace(/\s/g, ''),
          expYear: formData.expYear,
          expMonth: formData.expMonth,
          cvc: formData.cvc
        });
        
        const token = await tokenResponse.json();
        
        if (token.status) {
          const paymentResponse = await apiRequest('POST', '/api/epayco/process-payment', {
            tokenCard: token.id,
            docType: formData.docType,
            docNumber: formData.docNumber,
            name: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            cellPhone: formData.cellPhone,
            address: formData.address,
            city: formData.city,
            department: formData.department,
            country: formData.country,
            postalCode: formData.postalCode,
            amount: total,
            tax: 0,
            taxBase: subtotalAfterDiscount,
            description: `Compra Color Pacífico - ${cart.items.length} productos`,
            invoice: `ORDER-${Date.now()}`,
            discountAmount: discount
          });
          
          const payment = await paymentResponse.json();
          
          if (payment.success) {
            // Create order in database
            try {
              await createOrder({
                customerName: `${formData.firstName} ${formData.lastName}`,
                customerPhone: formData.cellPhone || formData.phone,
                customerEmail: formData.email,
                shippingCity: formData.city,
                shippingAddress: formData.address,
                paymentMethod: "credit_card",
                totalAmount: total,
                discountAmount: discount,
                discountCode: discountCode?.code,
                orderItems: cart.items.map(item => {
                  const product = products?.find((p: any) => p.id === item.productId);
                  return {
                    productId: item.productId,
                    productName: product?.name || 'Producto',
                    quantity: item.quantity,
                    size: item.size,
                    price: product ? Number(product.price) : 0
                  };
                }),
                ePaycoReference: payment.data?.ref_payco,
                ePaycoTransactionId: payment.data?.x_transaction_id
              });
            } catch (orderError) {
              console.error("Error creating order:", orderError);
              // Continue anyway - payment was successful
            }
            
            toast({
              title: "¡Pago exitoso!",
              description: "Tu pedido ha sido procesado correctamente.",
            });
            clearCart();
            window.location.href = "/";
          } else {
            throw new Error(payment.message || "Error procesando el pago");
          }
        } else {
          throw new Error(token.message || "Error creando token de pago");
        }
      }
    } catch (error: any) {
      console.error("Payment error:", error);
      toast({
        title: "Error en el pago",
        description: error.message || "Hubo un problema procesando tu pago. Por favor intenta de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getProductName = (productId: number) => {
    if (!products) return "Cargando...";
    const product = products.find((p: any) => p.id === productId);
    return product ? product.name : "Producto no encontrado";
  };

  const getProductPrice = (productId: number) => {
    if (!products) return 0;
    const product = products.find((p: any) => p.id === productId);
    return product ? Number(product.price) : 0;
  };

  return (
    <div className="pt-20 md:pt-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link href="/shop" className="inline-flex items-center text-sm mb-6 hover:text-gold">
          <ChevronLeft className="h-4 w-4 mr-1" />
          Continuar Comprando
        </Link>
        
        <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit}>
              {/* Personal Information */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Información Personal</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input 
                        id="firstName" 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Apellido</Label>
                      <Input 
                        id="lastName" 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="docType">Tipo de Documento</Label>
                      <Select 
                        value={formData.docType} 
                        onValueChange={(value) => handleSelectChange('docType', value)}
                      >
                        <SelectTrigger id="docType">
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                          <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                          <SelectItem value="NIT">NIT</SelectItem>
                          <SelectItem value="PP">Pasaporte</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="docNumber">Número de Documento</Label>
                      <Input 
                        id="docNumber" 
                        name="docNumber"
                        value={formData.docNumber}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input 
                      id="email" 
                      name="email"
                      type="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input 
                        id="phone" 
                        name="phone"
                        type="tel" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cellPhone">Celular</Label>
                      <Input 
                        id="cellPhone" 
                        name="cellPhone"
                        type="tel" 
                        value={formData.cellPhone}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Shipping Information */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Información de Envío</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Dirección</Label>
                    <Input 
                      id="address" 
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Ciudad</Label>
                      <Select 
                        value={formData.city} 
                        onValueChange={(value) => handleSelectChange('city', value)}
                      >
                        <SelectTrigger id="city">
                          <SelectValue placeholder="Seleccionar ciudad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Cali">Cali</SelectItem>
                          <SelectItem value="Buenaventura">Buenaventura</SelectItem>
                          <SelectItem value="Tumaco">Tumaco</SelectItem>
                          <SelectItem value="Quibdó">Quibdó</SelectItem>
                          <SelectItem value="Bogotá">Bogotá</SelectItem>
                          <SelectItem value="Medellín">Medellín</SelectItem>
                          <SelectItem value="Barranquilla">Barranquilla</SelectItem>
                          <SelectItem value="Cartagena">Cartagena</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Departamento</Label>
                      <Select 
                        value={formData.department} 
                        onValueChange={(value) => handleSelectChange('department', value)}
                      >
                        <SelectTrigger id="department">
                          <SelectValue placeholder="Seleccionar departamento" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Valle del Cauca">Valle del Cauca</SelectItem>
                          <SelectItem value="Chocó">Chocó</SelectItem>
                          <SelectItem value="Nariño">Nariño</SelectItem>
                          <SelectItem value="Cauca">Cauca</SelectItem>
                          <SelectItem value="Cundinamarca">Cundinamarca</SelectItem>
                          <SelectItem value="Antioquia">Antioquia</SelectItem>
                          <SelectItem value="Atlántico">Atlántico</SelectItem>
                          <SelectItem value="Bolívar">Bolívar</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Código Postal</Label>
                      <Input 
                        id="postalCode" 
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="country">País</Label>
                    <Select 
                      value={formData.country} 
                      onValueChange={(value) => handleSelectChange('country', value)}
                    >
                      <SelectTrigger id="country">
                        <SelectValue placeholder="Seleccionar país" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CO">Colombia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
              
              <Button 
                type="submit" 
                className="btn w-full py-3 bg-black text-white uppercase hover:bg-gold transition-colors duration-300"
                disabled={isProcessing || cart.items.length === 0}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Pagar con ePayco - ${total.toLocaleString()}
                  </>
                )}
              </Button>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                <img src="https://multimedia.epayco.co/dashboard/recourses/images/logo-epayco.png" alt="ePayco" className="h-6" />
                <span>Pago seguro procesado por ePayco</span>
              </div>
            </form>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <Card>
              <CardHeader>
                <CardTitle>Resumen del Pedido</CardTitle>
                <CardDescription>
                  {cart.items.length} {cart.items.length === 1 ? 'artículo' : 'artículos'} en tu carrito
                </CardDescription>
              </CardHeader>
              <CardContent>
                {cart.items.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-gray-500 mb-4">Tu carrito está vacío</p>
                    <Link href="/shop">
                      <Button variant="outline">Continuar Comprando</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.items.map((item) => (
                      <div key={item.id} className="flex justify-between py-2">
                        <div>
                          <p className="font-medium">{getProductName(item.productId)}</p>
                          <p className="text-sm text-gray-500">
                            Talla: {item.size} / Cantidad: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">
                          ${(getProductPrice(item.productId) * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                    
                    <Separator />
                    
                    <div className="flex justify-between">
                      <p>Subtotal</p>
                      <p className="font-medium">${subtotal.toLocaleString()}</p>
                    </div>
                    
                    {discountCode && (
                      <div className="flex justify-between text-green-600">
                        <p>Descuento ({discountCode.code})</p>
                        <p>-${Number(discountCode.discountAmount).toLocaleString()}</p>
                      </div>
                    )}
                    
                    <div className="flex justify-between">
                      <p>Envío</p>
                      <p className="font-medium">
                        {shipping === 0 ? 'Gratis' : `$${shipping.toLocaleString()}`}
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between">
                      <p className="font-bold">Total</p>
                      <p className="font-bold text-lg">${total.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex flex-col space-y-2">
                <p className="text-sm text-gray-500 w-full">
                  Envío gratis en pedidos superiores a $100.000
                </p>
                {discountCode && (
                  <div className="p-2 bg-green-50 border border-green-200 rounded text-sm text-green-800 w-full">
                    <strong>Código aplicado:</strong> {discountCode.code} - Descuento de ${Number(discountCode.discountAmount).toLocaleString()}
                  </div>
                )}
                <p className="text-sm text-gray-500 w-full">
                  Política de devolución de 30 días
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}