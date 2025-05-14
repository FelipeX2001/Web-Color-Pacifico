import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl mb-4">COLOR PACIFICO</h3>
            <p className="text-gray-600 mb-4">Marca de ropa premium inspirada en la costa para el estilo de vida moderno.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-gold transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-gold transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-gold transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 hover:text-gold transition-colors duration-300">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">Tienda</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Todos los Productos
                </Link>
              </li>
              <li>
                <Link href="/shop/t-shirts" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Camisetas
                </Link>
              </li>
              <li>
                <Link href="/shop/hoodies" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Sudaderas
                </Link>
              </li>
              <li>
                <Link href="/shop/jackets" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Chaquetas
                </Link>
              </li>
              <li>
                <Link href="/shop/accessories" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Accesorios
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">Empresa</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Sostenibilidad
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Contáctanos
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">Atención al Cliente</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shipping" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Información de Envío
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Devoluciones y Cambios
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Guía de Tallas
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 mb-4 md:mb-0">© 2024 Color Pacifico. Todos los derechos reservados.</p>
          <div className="flex space-x-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" 
              alt="Visa" 
              className="h-6"
            />
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" 
              alt="Mastercard" 
              className="h-6"
            />
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1280px-PayPal.svg.png" 
              alt="PayPal" 
              className="h-6"
            />
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/1200px-American_Express_logo_%282018%29.svg.png" 
              alt="American Express" 
              className="h-6"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
