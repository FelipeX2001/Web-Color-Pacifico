import { Instagram } from "lucide-react";
import comingSoonImage from "@assets/generated_images/Vertical_coming_soon_preview_6d0a1a6d.png";
import { useLanguage } from "@/contexts/LanguageContext";

const instagramPosts = [
  {
    id: 1,
    imageUrl: comingSoonImage,
    altText: "Próximamente - Color Pacifico Instagram"
  },
  {
    id: 2,
    imageUrl: comingSoonImage,
    altText: "Próximamente - Color Pacifico Instagram"
  },
  {
    id: 3,
    imageUrl: comingSoonImage,
    altText: "Próximamente - Color Pacifico Instagram"
  },
  {
    id: 4,
    imageUrl: comingSoonImage,
    altText: "Próximamente - Color Pacifico Instagram"
  }
];

export default function InstagramSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl mb-2 text-center">{t('instagram.title')}</h2>
        <p className="subheading text-center text-gray-600 mb-10">{t('instagram.subtitle')}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.map((post) => (
            <div key={post.id} className="overflow-hidden group relative">
              <img 
                src={post.imageUrl} 
                alt={t('instagram.coming.soon')} 
                className="w-full h-72 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 flex items-center justify-center transition-all duration-300">
                <Instagram className="text-white text-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <a 
            href="https://www.instagram.com/colorpacifico" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-black hover:text-gold transition-colors duration-300 flex items-center justify-center"
          >
            <span className="mr-2">{t('instagram.view.more')}</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
