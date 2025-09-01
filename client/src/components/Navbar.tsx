import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Search, User, ShoppingBag, X } from "lucide-react";
import { useCountdown } from "@/contexts/CountdownContext";
import { useScroll } from "@/contexts/ScrollContext";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

interface NavbarProps {
  toggleCart: () => void;
  cartItemsCount: number;
  scrolled: boolean;
}

export default function Navbar({ toggleCart, cartItemsCount, scrolled }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { isLaunched } = useCountdown();
  const { isHeroVisible } = useScroll();
  const { t } = useLanguage();
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  
  return (
    <header className={`fixed w-full bg-black z-50 transition-all duration-300 ${scrolled ? 'shadow-sm' : ''} ${isHeroVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Mobile menu button */}
          <button 
            className="md:hidden"
            onClick={toggleMobileMenu}
            aria-label="Alternar menú móvil"
          >
            <Menu className="h-6 w-6 text-white" />
          </button>
          
          {/* Logo */}
          <Link 
            href="/" 
            className="flex-1 md:flex-initial text-center md:text-left"
            onClick={() => {
              if (location === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img src="/logo/logo_blanco.jpg" alt="Color Pacifico" className="h-8 md:h-10 inline-block" />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/' ? 'text-gold' : ''}`}
              onClick={() => {
                if (location === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              {t('nav.home')}
            </Link>
            <Link 
              href="/shop" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location.startsWith('/shop') ? 'text-gold' : ''}`}
              onClick={() => {
                if (location.startsWith('/shop')) {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              {t('nav.shop')}
            </Link>
            <Link 
              href="/about" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/about' ? 'text-gold' : ''}`}
              onClick={() => {
                if (location === '/about') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              {t('nav.about')}
            </Link>
            <Link 
              href="/contact" 
              className={`nav-item text-white hover:text-gold transition-colors duration-300 ${location === '/contact' ? 'text-gold' : ''}`}
              onClick={() => {
                if (location === '/contact') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              Contacto
            </Link>
          </nav>
          
          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />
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
            onClick={() => {
              closeMobileMenu();
              if (location === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            {t('nav.home')}
          </Link>
          <Link 
            href="/shop" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={() => {
              closeMobileMenu();
              if (location.startsWith('/shop')) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            {t('nav.shop')}
          </Link>
          <Link 
            href="/about" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={() => {
              closeMobileMenu();
              if (location === '/about') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            {t('nav.about')}
          </Link>
          <Link 
            href="/contact" 
            className="block py-2 text-black hover:text-gold transition-colors duration-300"
            onClick={() => {
              closeMobileMenu();
              if (location === '/contact') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            Contacto
          </Link>
        </div>
      </div>
    </header>
  );
}
