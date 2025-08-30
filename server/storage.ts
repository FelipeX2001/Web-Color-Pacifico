import { 
  products, 
  categories, 
  colors, 
  productColors, 
  cartItems,
  discountCodes,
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
  type InsertUser,
  type DiscountCode,
  type InsertDiscountCode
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
  
  // Discount code methods
  getDiscountCodeByCode(code: string): Promise<DiscountCode | undefined>;
  validateDiscountCode(code: string): Promise<DiscountCode | null>;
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
        name: "Camisa Negra 01",
        slug: "camisa-negra-01",
        description: "Camisa negra de algodón peruano 310. Envío Gratis a todo el país. Disponible en tallas M, L y XL.",
        price: "189900",
        imageUrl: "/fotos/camisa_negra_01/negra_01_frontal.PNG",
        imageUrls: [
          "/fotos/camisa_negra_01/negra_01_frontal.PNG",
          "/fotos/camisa_negra_01/negra_01_espalda.PNG"
        ],
        categoryId: 1,
        isFeatured: true,
        isNew: true
      },
      {
        name: "Camisa Negra 02",
        slug: "camisa-negra-02",
        description: "Camisa negra de algodón peruano 310. Envío Gratis a todo el país. Disponible en tallas M, L y XL.",
        price: "189900",
        imageUrl: "/fotos/camisa_negra_02/negra_02_frontal.PNG",
        imageUrls: [
          "/fotos/camisa_negra_02/negra_02_frontal.PNG",
          "/fotos/camisa_negra_02/negra_02_espalda.PNG"
        ],
        categoryId: 1,
        isFeatured: true,
        isNew: false
      },
      {
        name: "Camisa Negra 03",
        slug: "camisa-negra-03",
        description: "Camisa negra de algodón peruano 310. Envío Gratis a todo el país. Disponible en tallas M, L y XL.",
        price: "189900",
        imageUrl: "/fotos/camisa_negra_03/negra_03_frontal.PNG",
        imageUrls: [
          "/fotos/camisa_negra_03/negra_03_frontal.PNG",
          "/fotos/camisa_negra_03/negra_03_espalda.PNG",
          "/fotos/camisa_negra_03/negra_03_adicional.jpg"
        ],
        categoryId: 1,
        isFeatured: true,
        isNew: false
      },
      {
        name: "Camisa Negra 04",
        slug: "camisa-negra-04",
        description: "Camisa negra de algodón peruano 310. Envío Gratis a todo el país. Disponible en tallas M, L y XL.",
        price: "189900",
        imageUrl: "/fotos/camisa_negra_04/negra_04_frontal.PNG",
        imageUrls: [
          "/fotos/camisa_negra_04/negra_04_frontal.PNG",
          "/fotos/camisa_negra_04/negra_04_espalda.PNG"
        ],
        categoryId: 1,
        isFeatured: false,
        isNew: true
      },
      {
        name: "Polo Blanca 01",
        slug: "polo-blanca-01",
        description: "Polo blanco de algodón peruano 310. Envío Gratis a todo el país. Disponible en tallas M, L y XL.",
        price: "189900",
        imageUrl: "/fotos/polo_blanca_01/polo_blanca_01.PNG",
        imageUrls: [
          "/fotos/polo_blanca_01/polo_blanca_01.PNG",
          "/fotos/polo_blanca_01/polo_blanca_02.PNG",
          "/fotos/polo_blanca_01/polo_negra.PNG"
        ],
        categoryId: 1,
        isFeatured: false,
        isNew: false
      }
    ];
    
    productData.forEach(product => {
      this.createProduct(product);
    });
    
    // Create product-color relationships (representando diferentes vistas y no colores reales)
    const productColorData: { productId: number, colorIds: number[] }[] = [
      { productId: 1, colorIds: [3, 4] }, // Camisa Negra 01: frontal, espalda
      { productId: 2, colorIds: [3, 4] }, // Camisa Negra 02: frontal, espalda
      { productId: 3, colorIds: [3, 4, 5] }, // Camisa Negra 03: frontal, espalda, adicional
      { productId: 4, colorIds: [3, 4] }, // Camisa Negra 04: frontal, espalda
      { productId: 5, colorIds: [4, 3, 1] }  // Polo Blanca 01: diferentes vistas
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
  
  // Discount code methods - These will query the real database
  async getDiscountCodeByCode(code: string): Promise<DiscountCode | undefined> {
    try {
      // This is a simplified implementation - in a real app you'd use Drizzle
      // For now, we'll return the hardcoded discount code since we know it exists
      if (code === "Pacifico2025") {
        return {
          id: 1,
          code: "Pacifico2025",
          discountAmount: "40000",
          isActive: true,
          description: "Código de descuento especial para lanzamiento - reduce el precio a 149.900"
        };
      }
      return undefined;
    } catch (error) {
      console.error("Error fetching discount code:", error);
      return undefined;
    }
  }
  
  async validateDiscountCode(code: string): Promise<DiscountCode | null> {
    const discountCode = await this.getDiscountCodeByCode(code);
    
    if (!discountCode || !discountCode.isActive) {
      return null;
    }
    
    return discountCode;
  }
}

export const storage = new MemStorage();
