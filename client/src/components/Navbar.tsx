import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Search, User, ShoppingBag, X } from "lucide-react";

interface NavbarProps {
  toggleCart: () => void;
  cartItemsCount: number;
  scrolled: boolean;
}

export default function Navbar({ toggleCart, cartItemsCount, scrolled }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  
  return (
    <header className={`fixed w-full bg-black z-50 transition-all duration-300 ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={toggleMobileMenu}
            aria-label="Alternar menú móvil"
          >
            <Menu className="h-6 w-6 text-white" />
          </button>
          
          {/* Logo */}
          <Link href="/" className="flex-1 md:flex-initial text-center md:text-left">
            <img src={`${import.meta.env.BASE_URL}assets/logo_blanco.jpg`} alt="Color Pacifico" className="h-12 md:h-14 inline-block" />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/' ? 'text-gold' : ''}`}
            >
              Inicio
            </Link>
            <Link 
              href="/shop" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location.startsWith('/shop') ? 'text-gold' : ''}`}
            >
              Tienda
            </Link>
            <Link 
              href="/shop/collections" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/shop/collections' ? 'text-gold' : ''}`}
            >
              Colecciones
            </Link>
            <Link 
              href="/about" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/about' ? 'text-gold' : ''}`}
            >
              Nosotros
            </Link>
            <Link 
              href="/contact" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/contact' ? 'text-gold' : ''}`}
            >
              Contacto
            </Link>
          </nav>
          
          {/* Right side icons */}
          <div className="flex items-center space-x-4 md:space-x-6">
            <button className="relative p-1" aria-label="Buscar">
              <Search className="h-5 w-5 text-white" />
            </button>
            <button className="relative p-1" aria-label="Cuenta">
              <User className="h-5 w-5 text-white" />
            </button>
            <button 
              className="relative p-1" 
              aria-label="Carrito" 
              onClick={toggleCart}
            >
              <ShoppingBag className="h-5 w-5 text-white" />
              {cartItemsCount > 0 && (
                <span className="cart-item-count">{cartItemsCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div 
        className={`mobile-menu bg-white w-full overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-64 border-b' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-4">
          <Link 
            href="/" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={closeMobileMenu}
          >
            Inicio
          </Link>
          <Link 
            href="/shop" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={closeMobileMenu}
          >
            Tienda
          </Link>
          <Link 
            href="/shop/collections" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={closeMobileMenu}
          >
            Colecciones
          </Link>
          <Link 
            href="/about" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={closeMobileMenu}
          >
            Nosotros
          </Link>
          <Link 
            href="/contact" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={closeMobileMenu}
          >
            Contacto
          </Link>
        </div>
      </div>
    </header>
  );
}
