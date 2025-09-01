import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.shop': 'Tienda',
    'nav.about': 'Nosotros',
    'nav.cart': 'Carrito',
    
    // Hero Section
    'hero.title': '¡La colección verano ya está aquí!',
    'hero.subtitle': 'Una colección que te conecta con lo natural, lo libre y lo nuestro',
    'hero.cta': 'Explorar colección',
    'hero.countdown.title': 'LANZAMIENTO EN',
    'hero.countdown.days': 'Días',
    'hero.countdown.hours': 'Horas',
    'hero.countdown.minutes': 'Minutos',
    'hero.countdown.seconds': 'Segundos',
    
    // Discount Banner
    'discount.text': '¡Usa el código "Pacifico2025" para recibir un descuento de $40.000!',
    
    // Products
    'products.featured.title': 'PRODUCTOS DESTACADOS',
    'products.featured.subtitle': 'Nuestros artículos más populares esta temporada',
    'products.view.all': 'Ver Todos los Productos',
    'products.add.cart': 'AÑADIR AL CARRITO',
    'products.select.size': 'Por favor selecciona una talla',
    'products.added.cart': 'Añadido al carrito',
    'products.new': 'NUEVO',
    
    // Event
    'event.title': 'EVENTO DE LANZAMIENTO',
    'event.subtitle': 'Únete a nosotros para el gran lanzamiento',
    'event.date': 'Sábado 30 | Hora: 8:00 PM',
    'event.location': 'Ubicación',
    
    // Brand Story
    'story.title': 'NUESTRA HISTORIA',
    'story.text1': 'Color Pacífico nace desde la espuma del mar, el canto de una ballena y la fuerza de la costa.',
    'story.text2': 'No venimos de una gran historia, aún. Pero estamos aquí para contar una nueva.',
    'story.text3': 'Somos una marca de ropa inspirada en el Pacífico Colombiano —en su gente, su ritmo, su arte, y sobre todo, en su energía. Aunque nuestros colores sean blanco y negro, no lo confundas: no somos neutros. Somos contraste, fuerza, identidad.',
    'story.text4': 'Nuestros íconos y estampados hablan de ballenas que cruzan océanos, de olas que no se detienen, de cultura viva que merece ser vista. No nos disfrazamos de moda: usamos la moda para contar una historia que apenas empieza. La del orgullo de una región que inspira desde el primer tambor hasta el último atardecer.',
    'story.text5': 'Aquí no vendemos solo ropa. Vendemos un grito, una ola, una causa. Una forma de decir: el Pacífico está presente, y se viste de historia.',
    'story.cta': 'Saber Más',
    
    // Footer
    'footer.newsletter.title': 'SUSCRÍBETE AL NEWSLETTER',
    'footer.newsletter.subtitle': 'Recibe las últimas noticias y ofertas exclusivas',
    'footer.contact': 'Contacto',
    'footer.follow': 'Síguenos',
    'footer.rights': 'Todos los derechos reservados.',
    
    // Cart
    'cart.title': 'Carrito de Compras',
    'cart.empty': 'Tu carrito está vacío',
    'cart.subtotal': 'Subtotal',
    'cart.discount': 'Descuento',
    'cart.total': 'Total',
    'cart.checkout': 'Finalizar Compra',
    'cart.remove': 'Eliminar',
    'cart.quantity': 'Cantidad',
    
    // Checkout
    'checkout.title': 'Finalizar Compra',
    'checkout.billing': 'Información de Facturación',
    'checkout.shipping': 'Información de Envío',
    'checkout.payment': 'Método de Pago',
    'checkout.summary': 'Resumen del Pedido',
    'checkout.first.name': 'Nombre',
    'checkout.last.name': 'Apellido',
    'checkout.email': 'Correo Electrónico',
    'checkout.phone': 'Teléfono',
    'checkout.address': 'Dirección',
    'checkout.city': 'Ciudad',
    'checkout.department': 'Departamento',
    'checkout.postal.code': 'Código Postal',
    'checkout.discount.code': 'Código de Descuento',
    'checkout.apply': 'Aplicar',
    'checkout.place.order': 'Realizar Pedido',
    
    // Categories
    'category.shirts': 'Camisas',
    'category.all': 'Todos',
    
    // Colors
    'color.white': 'Blanco',
    'color.black': 'Negro',
    
    // Sizes
    'size.xs': 'XS',
    'size.s': 'S',
    'size.m': 'M',
    'size.l': 'L',
    'size.xl': 'XL',
    
    // WhatsApp
    'whatsapp.help': '¿Necesitas ayuda?',
    'whatsapp.message': 'Hola, vengo desde la página web de Color Pacífico. Me gustaría más información sobre sus productos.',
    
    // General
    'loading': 'Cargando...',
    'error': 'Error',
    'success': 'Éxito',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.shop': 'Shop',
    'nav.about': 'About',
    'nav.cart': 'Cart',
    
    // Hero Section
    'hero.title': 'The summer collection is here!',
    'hero.subtitle': 'A collection that connects you with the natural, the free, and what\'s ours',
    'hero.cta': 'Explore collection',
    'hero.countdown.title': 'LAUNCHING IN',
    'hero.countdown.days': 'Days',
    'hero.countdown.hours': 'Hours',
    'hero.countdown.minutes': 'Minutes',
    'hero.countdown.seconds': 'Seconds',
    
    // Discount Banner
    'discount.text': 'Use code "Pacifico2025" to get a $40,000 discount!',
    
    // Products
    'products.featured.title': 'FEATURED PRODUCTS',
    'products.featured.subtitle': 'Our most popular items this season',
    'products.view.all': 'View All Products',
    'products.add.cart': 'ADD TO CART',
    'products.select.size': 'Please select a size',
    'products.added.cart': 'Added to cart',
    'products.new': 'NEW',
    
    // Event
    'event.title': 'LAUNCH EVENT',
    'event.subtitle': 'Join us for the grand launch',
    'event.date': 'Saturday 30 | Time: 8:00 PM',
    'event.location': 'Location',
    
    // Brand Story
    'story.title': 'OUR STORY',
    'story.text1': 'Color Pacífico is born from sea foam, whale songs, and the strength of the coast.',
    'story.text2': 'We don\'t come from a great story, yet. But we\'re here to tell a new one.',
    'story.text3': 'We are a clothing brand inspired by the Colombian Pacific —its people, rhythm, art, and above all, its energy. Although our colors are black and white, don\'t be confused: we\'re not neutral. We are contrast, strength, identity.',
    'story.text4': 'Our icons and prints speak of whales crossing oceans, waves that never stop, living culture that deserves to be seen. We don\'t disguise ourselves as fashion: we use fashion to tell a story that\'s just beginning. The story of pride in a region that inspires from the first drum to the last sunset.',
    'story.text5': 'Here we don\'t just sell clothes. We sell a cry, a wave, a cause. A way of saying: the Pacific is present, and it dresses in history.',
    'story.cta': 'Learn More',
    
    // Footer
    'footer.newsletter.title': 'SUBSCRIBE TO NEWSLETTER',
    'footer.newsletter.subtitle': 'Get the latest news and exclusive offers',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
    
    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.subtotal': 'Subtotal',
    'cart.discount': 'Discount',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.remove': 'Remove',
    'cart.quantity': 'Quantity',
    
    // Checkout
    'checkout.title': 'Checkout',
    'checkout.billing': 'Billing Information',
    'checkout.shipping': 'Shipping Information',
    'checkout.payment': 'Payment Method',
    'checkout.summary': 'Order Summary',
    'checkout.first.name': 'First Name',
    'checkout.last.name': 'Last Name',
    'checkout.email': 'Email',
    'checkout.phone': 'Phone',
    'checkout.address': 'Address',
    'checkout.city': 'City',
    'checkout.department': 'Department',
    'checkout.postal.code': 'Postal Code',
    'checkout.discount.code': 'Discount Code',
    'checkout.apply': 'Apply',
    'checkout.place.order': 'Place Order',
    
    // Categories
    'category.shirts': 'Shirts',
    'category.all': 'All',
    
    // Colors
    'color.white': 'White',
    'color.black': 'Black',
    
    // Sizes
    'size.xs': 'XS',
    'size.s': 'S',
    'size.m': 'M',
    'size.l': 'L',
    'size.xl': 'XL',
    
    // WhatsApp
    'whatsapp.help': 'Need help?',
    'whatsapp.message': 'Hello, I\'m coming from the Color Pacífico website. I would like more information about your products.',
    
    // General
    'loading': 'Loading...',
    'error': 'Error',
    'success': 'Success',
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}