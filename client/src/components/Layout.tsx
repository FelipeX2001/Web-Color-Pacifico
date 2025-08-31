import { ReactNode, useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import AudioPlayer from "./AudioPlayer";
import WhatsAppWidget from "./WhatsAppWidget";
import { useCart } from "@/hooks/useCart";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { cart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
    document.body.classList.toggle('overflow-hidden');
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar 
        toggleCart={toggleCart} 
        cartItemsCount={cart.items.length} 
        scrolled={scrolled} 
      />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={toggleCart} 
      />
      {/* Audio Player */}
      <AudioPlayer />
      {/* WhatsApp Widget */}
      <WhatsAppWidget />
      {/* Overlay for when cart is open */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40" 
          onClick={toggleCart}
        ></div>
      )}
    </div>
  );
}
