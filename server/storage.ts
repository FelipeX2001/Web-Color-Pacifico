import { 
  products, 
  categories, 
  colors, 
  productColors, 
  cartItems,
  discountCodes,
  users,
  administrators,
  orders,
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
  type InsertDiscountCode,
  type Administrator,
  type InsertAdministrator,
  type Order,
  type InsertOrder
} from "@shared/schema";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";

// Modify the interface with any CRUD methods
// you might need
export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Product methods
  getAllProducts(): Promise<(Product & { colors: number[] })[]>;
  getProductById(id: number): Promise<(Product & { colors: number[] }) | undefined>;
  getProductBySlug(slug: string): Promise<(Product & { colors: number[] }) | undefined>;
  getProductsByCategory(categoryId: number): Promise<(Product & { colors: number[] })[]>;
  getFeaturedProducts(): Promise<(Product & { colors: number[] })[]>;
  getRelatedProducts(categoryId: number, excludeProductId?: number): Promise<(Product & { colors: number[] })[]>;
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
  
  // Administrator methods
  getAdministratorByEmail(email: string): Promise<Administrator | undefined>;
  createAdministrator(admin: InsertAdministrator): Promise<Administrator>;
  validateAdministratorCredentials(email: string, password: string): Promise<Administrator | null>;
  
  // Order methods
  createOrder(order: InsertOrder): Promise<Order>;
  getAllOrders(): Promise<Order[]>;
  getOrderById(id: number): Promise<Order | undefined>;
  getOrderByOrderNumber(orderNumber: string): Promise<Order | undefined>;
  updateOrderStatus(id: number, status: string, paymentStatus?: string): Promise<Order | undefined>;
  updateOrderPaymentInfo(id: number, ePaycoReference: string, ePaycoTransactionId: string): Promise<Order | undefined>;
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
  async getAllProducts(): Promise<(Product & { colors: number[] })[]> {
    const products = Array.from(this.products.values());
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getProductById(id: number): Promise<(Product & { colors: number[] }) | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    // Enhance product with color information
    const colors = await this.getProductColors(product.id);
    return { ...product, colors };
  }
  
  async getProductBySlug(slug: string): Promise<(Product & { colors: number[] }) | undefined> {
    const product = Array.from(this.products.values()).find(
      (product) => product.slug === slug
    );
    if (!product) return undefined;
    
    // Enhance product with color information
    const colors = await this.getProductColors(product.id);
    return { ...product, colors };
  }
  
  async getProductsByCategory(categoryId: number): Promise<(Product & { colors: number[] })[]> {
    const products = Array.from(this.products.values()).filter(
      (product) => product.categoryId === categoryId
    );
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getFeaturedProducts(): Promise<(Product & { colors: number[] })[]> {
    const products = Array.from(this.products.values()).filter(
      (product) => product.isFeatured
    );
    
    // Enhance products with color information
    return Promise.all(products.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getRelatedProducts(categoryId: number, excludeProductId?: number): Promise<(Product & { colors: number[] })[]> {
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
    const product: Product = { 
      ...insertProduct, 
      id,
      imageUrls: insertProduct.imageUrls || null,
      isFeatured: insertProduct.isFeatured || false,
      isNew: insertProduct.isNew || false
    };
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
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id,
      quantity: insertCartItem.quantity || 1,
      size: insertCartItem.size || "M"
    };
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
  
  // Administrator methods (stub implementation for MemStorage)
  async getAdministratorByEmail(email: string): Promise<Administrator | undefined> {
    if (email === "oceanagencycol@gmail.com") {
      return {
        id: 1,
        email: "oceanagencycol@gmail.com",
        password: "Ocean@_2.0.2.5", // In real app, this should be hashed
        name: "Administrator",
        createdAt: "2025-01-08"
      };
    }
    return undefined;
  }
  
  async createAdministrator(admin: InsertAdministrator): Promise<Administrator> {
    return {
      id: 1,
      ...admin,
      createdAt: new Date().toISOString()
    };
  }
  
  async validateAdministratorCredentials(email: string, password: string): Promise<Administrator | null> {
    const admin = await this.getAdministratorByEmail(email);
    if (admin && admin.password === password) {
      return admin;
    }
    return null;
  }
  
  // Order methods (stub implementation for MemStorage)
  async createOrder(order: InsertOrder): Promise<Order> {
    return {
      id: Date.now(),
      ...order,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
  
  async getAllOrders(): Promise<Order[]> {
    return [];
  }
  
  async getOrderById(id: number): Promise<Order | undefined> {
    return undefined;
  }
  
  async getOrderByOrderNumber(orderNumber: string): Promise<Order | undefined> {
    return undefined;
  }
  
  async updateOrderStatus(id: number, status: string, paymentStatus?: string): Promise<Order | undefined> {
    return undefined;
  }
  
  async updateOrderPaymentInfo(id: number, ePaycoReference: string, ePaycoTransactionId: string): Promise<Order | undefined> {
    return undefined;
  }
}

// Database Storage Implementation
export class DbStorage implements IStorage {
  private db;
  
  constructor() {
    const sql = neon(process.env.DATABASE_URL!);
    this.db = drizzle(sql);
  }
  
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(user).returning();
    return result[0];
  }
  
  // Product methods
  async getAllProducts(): Promise<Product[]> {
    const result = await this.db.select().from(products);
    
    // Enhance products with color information
    return Promise.all(result.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getProductById(id: number): Promise<(Product & { colors: number[] }) | undefined> {
    const result = await this.db.select().from(products).where(eq(products.id, id));
    const product = result[0];
    if (!product) return undefined;
    
    // Enhance product with color information
    const colors = await this.getProductColors(product.id);
    return { ...product, colors };
  }
  
  async getProductBySlug(slug: string): Promise<(Product & { colors: number[] }) | undefined> {
    const result = await this.db.select().from(products).where(eq(products.slug, slug));
    const product = result[0];
    if (!product) return undefined;
    
    // Enhance product with color information
    const colors = await this.getProductColors(product.id);
    return { ...product, colors };
  }
  
  async getProductsByCategory(categoryId: number): Promise<(Product & { colors: number[] })[]> {
    const result = await this.db.select().from(products).where(eq(products.categoryId, categoryId));
    
    // Enhance products with color information
    return Promise.all(result.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getFeaturedProducts(): Promise<(Product & { colors: number[] })[]> {
    const result = await this.db.select().from(products).where(eq(products.isFeatured, true));
    
    // Enhance products with color information
    return Promise.all(result.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async getRelatedProducts(categoryId: number, excludeProductId?: number): Promise<(Product & { colors: number[] })[]> {
    const result = await this.db.select().from(products).where(eq(products.categoryId, categoryId));
    const filtered = excludeProductId ? result.filter(p => p.id !== excludeProductId) : result;
    
    // Enhance products with color information
    return Promise.all(filtered.map(async (product) => {
      const colors = await this.getProductColors(product.id);
      return { ...product, colors };
    }));
  }
  
  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await this.db.insert(products).values(product).returning();
    return result[0];
  }
  
  // Category methods
  async getAllCategories(): Promise<Category[]> {
    return await this.db.select().from(categories);
  }
  
  async getCategoryById(id: number): Promise<Category | undefined> {
    const result = await this.db.select().from(categories).where(eq(categories.id, id));
    return result[0];
  }
  
  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const result = await this.db.select().from(categories).where(eq(categories.slug, slug));
    return result[0];
  }
  
  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await this.db.insert(categories).values(category).returning();
    return result[0];
  }
  
  // Color methods
  async getAllColors(): Promise<Color[]> {
    return await this.db.select().from(colors);
  }
  
  async getColorById(id: number): Promise<Color | undefined> {
    const result = await this.db.select().from(colors).where(eq(colors.id, id));
    return result[0];
  }
  
  async createColor(color: InsertColor): Promise<Color> {
    const result = await this.db.insert(colors).values(color).returning();
    return result[0];
  }
  
  // Product-Color relationship methods
  async getProductColors(productId: number): Promise<number[]> {
    const result = await this.db.select().from(productColors).where(eq(productColors.productId, productId));
    return result.map(pc => pc.colorId);
  }
  
  async addProductColor(productColor: InsertProductColor): Promise<ProductColor> {
    const result = await this.db.insert(productColors).values(productColor).returning();
    return result[0];
  }
  
  // Cart methods (keep in-memory for simplicity since carts are temporary)
  async getCartItems(cartId: string): Promise<CartItem[]> {
    // For simplicity, we'll keep cart items in memory since they're temporary
    return [];
  }
  
  async addCartItem(cartItem: InsertCartItem): Promise<CartItem> {
    // For simplicity, we'll keep cart items in memory since they're temporary
    return { 
      ...cartItem, 
      id: Date.now(),
      quantity: cartItem.quantity || 1,
      size: cartItem.size || "M"
    };
  }
  
  async updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined> {
    return undefined;
  }
  
  async removeCartItem(id: number): Promise<void> {
    // Cart items are handled in frontend
  }
  
  async clearCart(cartId: string): Promise<void> {
    // Cart items are handled in frontend  
  }
  
  // Discount code methods
  async getDiscountCodeByCode(code: string): Promise<DiscountCode | undefined> {
    const result = await this.db.select().from(discountCodes).where(eq(discountCodes.code, code));
    return result[0];
  }
  
  async validateDiscountCode(code: string): Promise<DiscountCode | null> {
    const discountCode = await this.getDiscountCodeByCode(code);
    
    if (!discountCode || !discountCode.isActive) {
      return null;
    }
    
    return discountCode;
  }
  
  // Administrator methods
  async getAdministratorByEmail(email: string): Promise<Administrator | undefined> {
    const result = await this.db.select().from(administrators).where(eq(administrators.email, email));
    return result[0];
  }
  
  async createAdministrator(admin: InsertAdministrator): Promise<Administrator> {
    const result = await this.db.insert(administrators).values(admin).returning();
    return result[0];
  }
  
  async validateAdministratorCredentials(email: string, password: string): Promise<Administrator | null> {
    const admin = await this.getAdministratorByEmail(email);
    if (admin && admin.password === password) {
      return admin;
    }
    return null;
  }
  
  // Order methods
  async createOrder(order: InsertOrder): Promise<Order> {
    const result = await this.db.insert(orders).values(order).returning();
    return result[0];
  }
  
  async getAllOrders(): Promise<Order[]> {
    const result = await this.db.select().from(orders);
    return result.sort((a, b) => new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime());
  }
  
  async getOrderById(id: number): Promise<Order | undefined> {
    const result = await this.db.select().from(orders).where(eq(orders.id, id));
    return result[0];
  }
  
  async getOrderByOrderNumber(orderNumber: string): Promise<Order | undefined> {
    const result = await this.db.select().from(orders).where(eq(orders.orderNumber, orderNumber));
    return result[0];
  }
  
  async updateOrderStatus(id: number, status: string, paymentStatus?: string): Promise<Order | undefined> {
    const updateData: any = { status, updatedAt: new Date().toISOString() };
    if (paymentStatus) {
      updateData.paymentStatus = paymentStatus;
    }
    
    const result = await this.db.update(orders)
      .set(updateData)
      .where(eq(orders.id, id))
      .returning();
    return result[0];
  }
  
  async updateOrderPaymentInfo(id: number, ePaycoReference: string, ePaycoTransactionId: string): Promise<Order | undefined> {
    const result = await this.db.update(orders)
      .set({ 
        ePaycoReference, 
        ePaycoTransactionId, 
        paymentStatus: "paid",
        updatedAt: new Date().toISOString() 
      })
      .where(eq(orders.id, id))
      .returning();
    return result[0];
  }
}

export const storage = new DbStorage();
