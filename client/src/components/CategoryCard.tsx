import { Link } from "wouter";
import { Category } from "@shared/schema";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/shop/${category.slug}`}>
      <div className="relative overflow-hidden group">
        <img 
          src={category.imageUrl} 
          alt={`${category.name} category`} 
          className="w-full h-64 md:h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <h3 className="text-white text-xl md:text-2xl font-bold">{category.name.toUpperCase()}</h3>
        </div>
      </div>
    </Link>
  );
}
