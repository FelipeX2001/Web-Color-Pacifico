import { Instagram } from "lucide-react";

const instagramPosts = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    altText: "Instagram post - Person wearing Color Pacifico at the beach"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    altText: "Instagram post - Lifestyle shot of Color Pacifico clothing"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1495385794356-15371f348c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
    altText: "Instagram post - Sunset view with Color Pacifico apparel"
  },
  {
    id: 4,
    imageUrl: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600&h=600",
    altText: "Instagram post - Beach lifestyle with Color Pacifico"
  }
];

export default function InstagramSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl mb-2 text-center">#COLORPACIFICO</h2>
        <p className="subheading text-center text-gray-600 mb-10">Follow us on Instagram for more inspiration</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.map((post) => (
            <div key={post.id} className="overflow-hidden group relative">
              <img 
                src={post.imageUrl} 
                alt={post.altText} 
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
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-black hover:text-gold transition-colors duration-300 flex items-center justify-center"
          >
            <span className="mr-2">View More on Instagram</span>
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
