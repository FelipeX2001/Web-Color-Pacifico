import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import ProductCard from "@/components/ProductCard";
import NewsletterSection from "@/components/NewsletterSection";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCountdown } from "@/contexts/CountdownContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue
} from "@/components/ui/select";

export default function Shop() {
  const { t } = useLanguage();
  const [, params] = useRoute('/shop/:category');
  const categorySlug = params?.category;
  const { isLaunched } = useCountdown();
  
  const [sortOption, setSortOption] = useState("newest");
  
  // Fetch categories
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ['/api/categories'],
  });
  
  // Fetch products
  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: categorySlug 
      ? ['/api/products/category/slug', categorySlug] 
      : ['/api/products'],
  });
  
  // Fetch colors
  const { data: colors, isLoading: colorsLoading } = useQuery({
    queryKey: ['/api/colors'],
  });

  // Debug logging
  console.log('Categories data:', categories, 'Is array:', Array.isArray(categories));
  console.log('Products data:', products, 'Is array:', Array.isArray(products));
  console.log('Colors data:', colors, 'Is array:', Array.isArray(colors));
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categorySlug]);
  
  const isLoading = categoriesLoading || productsLoading || colorsLoading;
  
  const getCategoryTitle = () => {
    if (categorySlug && categories && Array.isArray(categories)) {
      const category = categories.find((cat: any) => cat.slug === categorySlug);
      return category ? category.name : t('shop.title');
    }
    return t('shop.title');
  };
  
  const getSortedProducts = () => {
    if (!products || !Array.isArray(products)) return [];
    
    const productsCopy = [...products];
    
    switch (sortOption) {
      case "newest":
        return productsCopy; // Assuming the API returns newest first
      case "price-low-high":
        return productsCopy.sort((a, b) => Number(a.price) - Number(b.price));
      case "price-high-low":
        return productsCopy.sort((a, b) => Number(b.price) - Number(a.price));
      case "name-a-z":
        return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
      case "name-z-a":
        return productsCopy.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return productsCopy;
    }
  };
  
  
  return (
    <div className="pt-20 md:pt-24">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">{getCategoryTitle()}</h1>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          {/* Filter by category on mobile */}
          <div className="w-full md:w-auto mb-4 md:mb-0">
            <Select
              value={categorySlug || "all"}
              onValueChange={(value) => {
                if (value === "all") {
                  window.location.href = "/shop";
                } else {
                  window.location.href = `/shop/${value}`;
                }
              }}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder={t('shop.filter.category')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('shop.title')}</SelectItem>
                {categories && Array.isArray(categories) && (categories as any[]).map((category: any) => (
                  <SelectItem key={category.id} value={category.slug}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Sort options */}
          <div className="w-full md:w-auto">
            <Select
              value={sortOption}
              onValueChange={setSortOption}
            >
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder={t('shop.sort.by')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">{t('shop.sort.newest')}</SelectItem>
                <SelectItem value="price-low-high">{t('shop.sort.price.low.high')}</SelectItem>
                <SelectItem value="price-high-low">{t('shop.sort.price.high.low')}</SelectItem>
                <SelectItem value="name-a-z">{t('shop.sort.name.az')}</SelectItem>
                <SelectItem value="name-z-a">{t('shop.sort.name.za')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-80 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : products && Array.isArray(products) && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {getSortedProducts().map((product: any) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                colors={Array.isArray(colors) ? colors.filter((color: any) => 
                  product.colors && product.colors.includes(color.id)
                ) : []} 
                useSecondImageFirst={true}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl mb-4">{t('shop.no.products')}</h3>
            <p className="text-gray-600">
              {t('shop.no.products.description')}
            </p>
          </div>
        )}
      </div>
      
      <NewsletterSection />
    </div>
  );
}
