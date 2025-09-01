import { Link } from "wouter";
import { Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-white pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="block mb-4">
              <img src="/logo/logo_negro.jpg" alt="Color Pacifico" className="h-12" />
            </Link>
            <p className="text-gray-600 mb-4">{t('footer.brand.description')}</p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/colorpacifico" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gold transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">{t('footer.shop')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.all.products')}
                </Link>
              </li>
              <li>
                <Link href="/shop/t-shirts" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.tshirts')}
                </Link>
              </li>
              <li>
                <Link href="/shop/hoodies" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.hoodies')}
                </Link>
              </li>
              <li>
                <Link href="/shop/jackets" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.jackets')}
                </Link>
              </li>
              <li>
                <Link href="/shop/accessories" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.accessories')}
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">{t('footer.company')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.about.us')}
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.sustainability')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.contact.us')}
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-wider">{t('footer.customer.service')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shipping" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.shipping.info')}
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.returns')}
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.size.guide')}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-gold transition-colors duration-300">
                  {t('footer.faq')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 mb-4 md:mb-0">{t('footer.copyright')}</p>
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
