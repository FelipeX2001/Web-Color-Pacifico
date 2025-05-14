import { 
  products, 
  categories, 
  colors, 
  productColors, 
  cartItems,
  type Product, 
  type InsertProduct,
  type Category,
  type InsertCategory,
  type Color,
  type InsertColor,
  type ProductColor,
  type InsertProductColor,
  type CartItem,
  type InsertCartItem,
  type User,
  type InsertUser
} from "@shared/schema";

// Modify the interface with any CRUD methods
// you might need
export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Product methods
  getAllProducts(): Promise<Product[]>;
  getProductById(id: number): Promise<Product | undefined>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProductsByCategory(categoryId: number): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getRelatedProducts(categoryId: number, excludeProductId?: number): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Category methods
  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: number): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // Color methods
  getAllColors(): Promise<Color[]>;
  getColorById(id: number): Promise<Color | undefined>;
  createColor(color: InsertColor): Promise<Color>;
  
  // Product-Color relationship methods
  getProductColors(productId: number): Promise<number[]>;
  addProductColor(productColor: InsertProductColor): Promise<ProductColor>;
  
  // Cart methods
  getCartItems(cartId: string): Promise<CartItem[]>;
  addCartItem(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined>;
  removeCartItem(id: number): Promise<void>;
  clearCart(cartId: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private products: Map<number, Product>;
  private categories: Map<number, Category>;
  private colors: Map<number, Color>;
  private productColors: Map<number, ProductColor>;
  private cartItems: Map<number, CartItem>;
  
  private userCurrentId: number;
  private productCurrentId: number;
  private categoryCurrentId: number;
  private colorCurrentId: number;
  private productColorCurrentId: number;
  private cartItemCurrentId: number;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.categories = new Map();
    this.colors = new Map();
    this.productColors = new Map();
    this.cartItems = new Map();
    
    this.userCurrentId = 1;
    this.productCurrentId = 1;
    this.categoryCurrentId = 1;
    this.colorCurrentId = 1;
    this.productColorCurrentId = 1;
    this.cartItemCurrentId = 1;
    
    // Initialize with sample data
    this.initializeSampleData();
  }
  
  private initializeSampleData() {
    // Create categories
    const categoryData: InsertCategory[] = [
      { name: "T-Shirts", slug: "t-shirts", imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800" },
      { name: "Hoodies", slug: "hoodies", imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800" },
      { name: "Jackets", slug: "jackets", imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800" },
      { name: "Accessories", slug: "accessories", imageUrl: "https://images.pexels.com/photos/45055/pexels-photo-45055.jpeg?auto=compress&cs=tinysrgb&w=600&h=800" }
    ];
    
    categoryData.forEach(category => {
      this.createCategory(category);
    });
    
    // Create colors
    const colorData: InsertColor[] = [
      { name: "Blue", hexCode: "#3b82f6" },
      { name: "Gray", hexCode: "#9ca3af" },
      { name: "Black", hexCode: "#000000" },
      { name: "White", hexCode: "#ffffff" },
      { name: "Green", hexCode: "#34d399" },
      { name: "Gold", hexCode: "#D4AF37" },
      { name: "Brown", hexCode: "#92400e" }
    ];
    
    colorData.forEach(color => {
      this.createColor(color);
    });
    
    // Create products
    const productData: InsertProduct[] = [
      {
        name: "Coastal Breeze T-Shirt",
        slug: "coastal-breeze-t-shirt",
        description: "Lightweight and comfortable t-shirt inspired by coastal sunsets. Perfect for a day at the beach or casual evening out.",
        price: "45.00",
        imageUrl: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1618354691438-25bc04584c23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 1,
        isFeatured: true,
        isNew: false
      },
      {
        name: "Pacific Waves Hoodie",
        slug: "pacific-waves-hoodie",
        description: "Stay warm with our super-soft Pacific Waves hoodie. Features a relaxed fit and ocean-inspired design.",
        price: "79.00",
        imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1627910016961-ee310ef7f3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 2,
        isFeatured: true,
        isNew: false
      },
      {
        name: "Sunset Boulevard Jacket",
        slug: "sunset-boulevard-jacket",
        description: "Our premium jacket with a timeless design. Water-resistant and perfect for those cool coastal evenings.",
        price: "125.00",
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1548883354-7622d03aca27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1495385794356-15371f348c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 3,
        isFeatured: true,
        isNew: true
      },
      {
        name: "Offshore Cap",
        slug: "offshore-cap",
        description: "Classic cap featuring our signature X logo. Adjustable strap for the perfect fit.",
        price: "35.00",
        imageUrl: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1534215754734-18e55d13e346?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1517941823-815bea90d291?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 4,
        isFeatured: true,
        isNew: false
      },
      {
        name: "Golden Hour Tee",
        slug: "golden-hour-tee",
        description: "Inspired by beach sunsets, this tee captures the magic of golden hour with a minimalist design.",
        price: "42.00",
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 1,
        isFeatured: false,
        isNew: true
      },
      {
        name: "Ocean Blue Zip Hoodie",
        slug: "ocean-blue-zip-hoodie",
        description: "Premium zip hoodie in a vibrant ocean blue. Features a comfortable fit and front pockets.",
        price: "85.00",
        imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 2,
        isFeatured: false,
        isNew: false
      },
      {
        name: "Urban Explorer Jacket",
        slug: "urban-explorer-jacket",
        description: "Versatile jacket designed for both city and coastal adventures. Water-resistant with hidden pockets.",
        price: "135.00",
        imageUrl: "https://images.unsplash.com/photo-1548883354-7622d03aca27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1548883354-7622d03aca27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 3,
        isFeatured: false,
        isNew: false
      },
      {
        name: "Beach Tote Bag",
        slug: "beach-tote-bag",
        description: "Spacious tote bag perfect for beach days. Made from durable canvas with our signature gold accents.",
        price: "55.00",
        imageUrl: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
        imageUrls: [
          "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000",
          "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000"
        ],
        categoryId: 4,
        isFeatured: false,
        isNew: true
      }
    ];
    
    productData.forEach(product => {
      this.createProduct(product);
    });
    
    // Create product-color relationships
    const productColorData: { productId: number, colorIds: number[] }[] = [
      { productId: 1, colorIds: [1, 2, 3] },
      { productId: 2, colorIds: [3, 1, 5] },
      { productId: 3, colorIds: [7, 3] },
      { productId: 4, colorIds: [3, 4, 6] },
      { productId: 5, colorIds: [6, 4, 2] },
      { productId: 6, colorIds: [1, 3, 5] },
      { productId: 7, colorIds: [2, 7, 3] },
      { productId: 8, colorIds: [4, 6, 1] }
    ];
    
    productColorData.forEach(({ productId, colorIds }) => {
      colorIds.forEach(colorId => {
        this.addProductColor({ productId, colorId });
      });
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Product methods
  async getAllProducts(): Promise<Product[]> {
    const products = Array.from(this.products.values());
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getProductById(id: number): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    // Enhance product with color information
    const colors = await this.getProductColors(product.id);
    return { ...product, colors };
  }
  
  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const product = Array.from(this.products.values()).find(
      (product) => product.slug === slug
    );
    if (!product) return undefined;
    
    // Enhance product with color information
    const colors = await this.getProductColors(product.id);
    return { ...product, colors };
  }
  
  async getProductsByCategory(categoryId: number): Promise<Product[]> {
    const products = Array.from(this.products.values()).filter(
      (product) => product.categoryId === categoryId
    );
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getFeaturedProducts(): Promise<Product[]> {
    const products = Array.from(this.products.values()).filter(
      (product) => product.isFeatured
    );
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getRelatedProducts(categoryId: number, excludeProductId?: number): Promise<Product[]> {
    const products = Array.from(this.products.values()).filter(
      (product) => product.categoryId === categoryId && product.id !== excludeProductId
    );
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = this.productCurrentId++;
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }
  
  // Category methods
  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }
  
  async getCategoryById(id: number): Promise<Category | undefined> {
    return this.categories.get(id);
  }
  
  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(
      (category) => category.slug === slug
    );
  }
  
  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = this.categoryCurrentId++;
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }
  
  // Color methods
  async getAllColors(): Promise<Color[]> {
    return Array.from(this.colors.values());
  }
  
  async getColorById(id: number): Promise<Color | undefined> {
    return this.colors.get(id);
  }
  
  async createColor(insertColor: InsertColor): Promise<Color> {
    const id = this.colorCurrentId++;
    const color: Color = { ...insertColor, id };
    this.colors.set(id, color);
    return color;
  }
  
  // Product-Color relationship methods
  async getProductColors(productId: number): Promise<number[]> {
    return Array.from(this.productColors.values())
      .filter(pc => pc.productId === productId)
      .map(pc => pc.colorId);
  }
  
  async addProductColor(insertProductColor: InsertProductColor): Promise<ProductColor> {
    const id = this.productColorCurrentId++;
    const productColor: ProductColor = { ...insertProductColor, id };
    this.productColors.set(id, productColor);
    return productColor;
  }
  
  // Cart methods
  async getCartItems(cartId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(
      (item) => item.cartId === cartId
    );
  }
  
  async addCartItem(insertCartItem: InsertCartItem): Promise<CartItem> {
    const id = this.cartItemCurrentId++;
    const cartItem: CartItem = { ...insertCartItem, id };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }
  
  async updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined> {
    const cartItem = this.cartItems.get(id);
    if (!cartItem) return undefined;
    
    const updatedCartItem: CartItem = { ...cartItem, quantity };
    this.cartItems.set(id, updatedCartItem);
    return updatedCartItem;
  }
  
  async removeCartItem(id: number): Promise<void> {
    this.cartItems.delete(id);
  }
  
  async clearCart(cartId: string): Promise<void> {
    const itemsToRemove = Array.from(this.cartItems.entries())
      .filter(([_, item]) => item.cartId === cartId)
      .map(([id]) => id);
    
    itemsToRemove.forEach(id => this.cartItems.delete(id));
  }
}

export const storage = new MemStorage();
