import { pgTable, text, serial, integer, boolean, numeric, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Product categories
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  imageUrl: text("image_url").notNull(),
});

export const insertCategorySchema = createInsertSchema(categories).pick({
  name: true,
  slug: true,
  imageUrl: true,
});

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

// Product color variants
export const colors = pgTable("colors", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  hexCode: text("hex_code").notNull(),
});

export const insertColorSchema = createInsertSchema(colors).pick({
  name: true,
  hexCode: true,
});

export type InsertColor = z.infer<typeof insertColorSchema>;
export type Color = typeof colors.$inferSelect;

// Products
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  imageUrl: text("image_url").notNull(),
  imageUrls: text("image_urls").array(),
  categoryId: integer("category_id").notNull(),
  isFeatured: boolean("is_featured").default(false),
  isNew: boolean("is_new").default(false),
});

export const insertProductSchema = createInsertSchema(products).pick({
  name: true,
  slug: true,
  description: true,
  price: true,
  imageUrl: true,
  imageUrls: true,
  categoryId: true,
  isFeatured: true,
  isNew: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Product-color relationships
export const productColors = pgTable("product_colors", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  colorId: integer("color_id").notNull(),
});

export const insertProductColorSchema = createInsertSchema(productColors).pick({
  productId: true,
  colorId: true,
});

export type InsertProductColor = z.infer<typeof insertProductColorSchema>;
export type ProductColor = typeof productColors.$inferSelect;

// Cart Items
export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  cartId: text("cart_id").notNull(),
  productId: integer("product_id").notNull(),
  colorId: integer("color_id").notNull(),
  quantity: integer("quantity").default(1).notNull(),
  size: text("size").default("M").notNull(),
});

export const insertCartItemSchema = createInsertSchema(cartItems).pick({
  cartId: true,
  productId: true,
  colorId: true,
  quantity: true,
  size: true,
});

export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type CartItem = typeof cartItems.$inferSelect;

// Users
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Discount Codes
export const discountCodes = pgTable("discount_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  discountAmount: numeric("discount_amount", { precision: 10, scale: 2 }).notNull(),
  isActive: boolean("is_active").default(true),
  description: text("description"),
});

export const insertDiscountCodeSchema = createInsertSchema(discountCodes).pick({
  code: true,
  discountAmount: true,
  isActive: true,
  description: true,
});

export type InsertDiscountCode = z.infer<typeof insertDiscountCodeSchema>;
export type DiscountCode = typeof discountCodes.$inferSelect;

// Administrators
export const administrators = pgTable("administrators", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  createdAt: text("created_at").default("now()"),
});

export const insertAdministratorSchema = createInsertSchema(administrators).pick({
  email: true,
  password: true,
  name: true,
});

export type InsertAdministrator = z.infer<typeof insertAdministratorSchema>;
export type Administrator = typeof administrators.$inferSelect;

// Orders
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email"),
  shippingCity: text("shipping_city").notNull(),
  shippingAddress: text("shipping_address"),
  paymentMethod: text("payment_method").notNull(), // "credit_card", "pse", "cash", etc.
  totalAmount: numeric("total_amount", { precision: 10, scale: 2 }).notNull(),
  discountAmount: numeric("discount_amount", { precision: 10, scale: 2 }).default("0"),
  discountCode: text("discount_code"),
  status: text("status").default("pending").notNull(), // "pending", "processing", "completed", "cancelled"
  paymentStatus: text("payment_status").default("pending").notNull(), // "pending", "paid", "failed"
  ePaycoReference: text("epayco_reference"),
  ePaycoTransactionId: text("epayco_transaction_id"),
  orderItems: jsonb("order_items").notNull(), // JSON array of products with quantities and details
  createdAt: text("created_at").default("now()"),
  updatedAt: text("updated_at").default("now()"),
});

export const insertOrderSchema = createInsertSchema(orders).pick({
  orderNumber: true,
  customerName: true,
  customerPhone: true,
  customerEmail: true,
  shippingCity: true,
  shippingAddress: true,
  paymentMethod: true,
  totalAmount: true,
  discountAmount: true,
  discountCode: true,
  status: true,
  paymentStatus: true,
  ePaycoReference: true,
  ePaycoTransactionId: true,
  orderItems: true,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
