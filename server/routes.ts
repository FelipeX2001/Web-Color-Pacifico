import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import epaycoSdk from 'epayco-sdk-node';
import crypto from 'crypto';

const epayco = epaycoSdk({
  apiKey: process.env.EPAYCO_PUBLIC_KEY,
  privateKey: process.env.EPAYCO_PRIVATE_KEY,
  lang: 'ES',
  test: true // Set to false for production
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Categories endpoints
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      
      const category = await storage.getCategoryById(id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      res.json(category);
    } catch (error) {
      console.error("Error fetching category:", error);
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  app.get("/api/categories/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const category = await storage.getCategoryBySlug(slug);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      res.json(category);
    } catch (error) {
      console.error("Error fetching category by slug:", error);
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  // Products endpoints
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/featured", async (req, res) => {
    try {
      const featuredProducts = await storage.getFeaturedProducts();
      res.json(featuredProducts);
    } catch (error) {
      console.error("Error fetching featured products:", error);
      res.status(500).json({ message: "Failed to fetch featured products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }
      
      const product = await storage.getProductById(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.get("/api/products/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const product = await storage.getProductBySlug(slug);
      
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      res.json(product);
    } catch (error) {
      console.error("Error fetching product by slug:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.get("/api/products/category/:categoryId", async (req, res) => {
    try {
      const categoryId = parseInt(req.params.categoryId);
      if (isNaN(categoryId)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      
      const products = await storage.getProductsByCategory(categoryId);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products by category:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/category/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const category = await storage.getCategoryBySlug(slug);
      
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      
      const products = await storage.getProductsByCategory(category.id);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products by category slug:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/related/:categoryId", async (req, res) => {
    try {
      const categoryId = parseInt(req.params.categoryId);
      if (isNaN(categoryId)) {
        return res.status(400).json({ message: "Invalid category ID" });
      }
      
      const excludeProductId = req.query.excludeId ? parseInt(req.query.excludeId as string) : undefined;
      
      const relatedProducts = await storage.getRelatedProducts(categoryId, excludeProductId);
      res.json(relatedProducts);
    } catch (error) {
      console.error("Error fetching related products:", error);
      res.status(500).json({ message: "Failed to fetch related products" });
    }
  });

  // Colors endpoints
  app.get("/api/colors", async (req, res) => {
    try {
      const colors = await storage.getAllColors();
      res.json(colors);
    } catch (error) {
      console.error("Error fetching colors:", error);
      res.status(500).json({ message: "Failed to fetch colors" });
    }
  });

  app.get("/api/colors/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid color ID" });
      }
      
      const color = await storage.getColorById(id);
      if (!color) {
        return res.status(404).json({ message: "Color not found" });
      }
      
      res.json(color);
    } catch (error) {
      console.error("Error fetching color:", error);
      res.status(500).json({ message: "Failed to fetch color" });
    }
  });

  // Product colors endpoints
  app.get("/api/products/:productId/colors", async (req, res) => {
    try {
      const productId = parseInt(req.params.productId);
      if (isNaN(productId)) {
        return res.status(400).json({ message: "Invalid product ID" });
      }
      
      const colorIds = await storage.getProductColors(productId);
      const colors = await Promise.all(
        colorIds.map(id => storage.getColorById(id))
      );
      
      // Filter out any undefined colors
      res.json(colors.filter(Boolean));
    } catch (error) {
      console.error("Error fetching product colors:", error);
      res.status(500).json({ message: "Failed to fetch product colors" });
    }
  });

  // Cart endpoints
  app.get("/api/cart/:cartId", async (req, res) => {
    try {
      const cartId = req.params.cartId;
      const cartItems = await storage.getCartItems(cartId);
      res.json(cartItems);
    } catch (error) {
      console.error("Error fetching cart items:", error);
      res.status(500).json({ message: "Failed to fetch cart items" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const { cartId, productId, colorId, quantity, size } = req.body;
      
      if (!cartId || !productId || !colorId) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      
      const product = await storage.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      const color = await storage.getColorById(colorId);
      if (!color) {
        return res.status(404).json({ message: "Color not found" });
      }
      
      const cartItem = await storage.addCartItem({
        cartId,
        productId,
        colorId,
        quantity: quantity || 1,
        size: size || "M"
      });
      
      res.status(201).json(cartItem);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(500).json({ message: "Failed to add item to cart" });
    }
  });

  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid item ID" });
      }
      
      const { quantity } = req.body;
      if (quantity === undefined || quantity < 1) {
        return res.status(400).json({ message: "Invalid quantity" });
      }
      
      const updatedItem = await storage.updateCartItemQuantity(id, quantity);
      if (!updatedItem) {
        return res.status(404).json({ message: "Cart item not found" });
      }
      
      res.json(updatedItem);
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid item ID" });
      }
      
      await storage.removeCartItem(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing cart item:", error);
      res.status(500).json({ message: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart/clear/:cartId", async (req, res) => {
    try {
      const cartId = req.params.cartId;
      await storage.clearCart(cartId);
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing cart:", error);
      res.status(500).json({ message: "Failed to clear cart" });
    }
  });

  // ePayco payment endpoints
  app.post("/api/epayco/create-token", async (req, res) => {
    try {
      const credit_info = {
        "card[number]": req.body.cardNumber,
        "card[exp_year]": req.body.expYear,
        "card[exp_month]": req.body.expMonth,
        "card[cvc]": req.body.cvc,
        "hasCvv": true
      };
      
      const token = await epayco.token.create(credit_info);
      res.json(token);
    } catch (error: any) {
      console.error("Error creating token:", error);
      res.status(500).json({ message: "Error creating payment token", error: error.message });
    }
  });
  
  app.post("/api/epayco/process-payment", async (req, res) => {
    try {
      const {
        tokenCard,
        docType,
        docNumber,
        name,
        lastName,
        email,
        phone,
        cellPhone,
        address,
        city,
        department,
        country,
        postalCode,
        amount,
        tax,
        taxBase,
        description,
        invoice,
        discountAmount
      } = req.body;
      
      // Apply discount if available
      const finalAmount = discountAmount ? amount - discountAmount : amount;
      
      const payment_info = {
        token_card: tokenCard,
        doc_type: docType || "CC",
        doc_number: docNumber,
        name: name,
        last_name: lastName,
        email: email,
        bill: invoice || `ORDER-${Date.now()}`,
        description: description || "Compra en Color Pacífico",
        value: finalAmount.toString(),
        tax: tax || "0",
        tax_base: taxBase || finalAmount.toString(),
        currency: "COP",
        dues: "1",
        address: address,
        city: city,
        departamento: department,
        country: country || "CO",
        phone: phone,
        cell_phone: cellPhone,
        postal_code: postalCode,
        ip: req.ip || "190.000.000.000",
        url_response: `${req.protocol}://${req.get('host')}/payment-response`,
        url_confirmation: `${req.protocol}://${req.get('host')}/api/epayco/confirmation`,
        method_confirmation: "POST",
        extra1: discountAmount ? `Descuento aplicado: ${discountAmount}` : "",
        test: true // Set to false for production
      };
      
      const charge = await epayco.charge.create(payment_info);
      res.json(charge);
    } catch (error: any) {
      console.error("Error processing payment:", error);
      res.status(500).json({ message: "Error processing payment", error: error.message });
    }
  });
  
  app.post("/api/epayco/confirmation", async (req, res) => {
    try {
      const { x_ref_payco, x_transaction_id, x_amount, x_currency_code, x_signature } = req.body;
      
      // Validate signature
      const p_cust_id_cliente = process.env.EPAYCO_P_CUST_ID;
      const p_key = process.env.EPAYCO_P_KEY;
      
      const signature = crypto
        .createHash('sha256')
        .update(`${p_cust_id_cliente}^${p_key}^${x_ref_payco}^${x_transaction_id}^${x_amount}^${x_currency_code}`)
        .digest('hex');
      
      if (x_signature === signature) {
        // Process confirmed payment
        console.log('Payment confirmed:', req.body);
        res.json({ success: true });
      } else {
        res.status(400).json({ success: false, message: 'Invalid signature' });
      }
    } catch (error: any) {
      console.error("Error in payment confirmation:", error);
      res.status(500).json({ message: "Error in payment confirmation", error: error.message });
    }
  });
  
  app.get("/api/epayco/transaction/:ref", async (req, res) => {
    try {
      const reference = req.params.ref;
      const transaction = await epayco.charge.get(reference);
      res.json(transaction);
    } catch (error: any) {
      console.error("Error fetching transaction:", error);
      res.status(500).json({ message: "Error fetching transaction", error: error.message });
    }
  });
  
  // Discount code endpoints
  app.post("/api/discount/validate", async (req, res) => {
    try {
      const { code } = req.body;
      
      if (!code) {
        return res.status(400).json({ message: "Código de descuento requerido" });
      }
      
      const discountCode = await storage.validateDiscountCode(code);
      
      if (!discountCode) {
        return res.status(404).json({ message: "Código de descuento inválido o expirado" });
      }
      
      res.json(discountCode);
    } catch (error) {
      console.error("Error validating discount code:", error);
      res.status(500).json({ message: "Failed to validate discount code" });
    }
  });

  // Admin authentication middleware
  const requireAdminAuth = (req: any, res: any, next: any) => {
    if (!req.session?.adminId) {
      return res.status(401).json({ message: "Admin authentication required" });
    }
    next();
  };

  // Admin authentication endpoints
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email y contraseña requeridos" });
      }
      
      const admin = await storage.validateAdministratorCredentials(email, password);
      
      if (!admin) {
        return res.status(401).json({ message: "Credenciales inválidas" });
      }
      
      // Store admin ID in session
      req.session.adminId = admin.id;
      req.session.adminEmail = admin.email;
      
      res.json({ 
        success: true, 
        admin: { 
          id: admin.id, 
          email: admin.email, 
          name: admin.name 
        } 
      });
    } catch (error) {
      console.error("Error in admin login:", error);
      res.status(500).json({ message: "Error en inicio de sesión" });
    }
  });

  app.post("/api/admin/logout", (req: any, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: "Error al cerrar sesión" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/admin/me", requireAdminAuth, async (req: any, res) => {
    try {
      const admin = await storage.getAdministratorByEmail(req.session.adminEmail);
      if (!admin) {
        return res.status(404).json({ message: "Administrador no encontrado" });
      }
      
      res.json({ 
        id: admin.id, 
        email: admin.email, 
        name: admin.name 
      });
    } catch (error) {
      console.error("Error fetching admin:", error);
      res.status(500).json({ message: "Error al obtener datos del administrador" });
    }
  });

  // Order creation endpoint (for checkout process)
  app.post("/api/orders", async (req, res) => {
    try {
      const {
        customerName,
        customerPhone,
        customerEmail,
        shippingCity,
        shippingAddress,
        paymentMethod,
        totalAmount,
        discountAmount,
        discountCode,
        orderItems,
        ePaycoReference,
        ePaycoTransactionId
      } = req.body;
      
      if (!customerName || !customerPhone || !shippingCity || !paymentMethod || !totalAmount || !orderItems) {
        return res.status(400).json({ message: "Datos de pedido incompletos" });
      }
      
      // Generate unique order number
      const orderNumber = `CP-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
      
      const order = await storage.createOrder({
        orderNumber,
        customerName,
        customerPhone,
        customerEmail,
        shippingCity,
        shippingAddress,
        paymentMethod,
        totalAmount: totalAmount.toString(),
        discountAmount: discountAmount ? discountAmount.toString() : "0",
        discountCode,
        status: "pending",
        paymentStatus: ePaycoReference ? "paid" : "pending",
        ePaycoReference,
        ePaycoTransactionId,
        orderItems: JSON.stringify(orderItems)
      });
      
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ message: "Error al crear pedido" });
    }
  });

  // Admin order management endpoints
  app.get("/api/admin/orders", requireAdminAuth, async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Error al obtener pedidos" });
    }
  });

  app.get("/api/admin/orders/:id", requireAdminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "ID de pedido inválido" });
      }
      
      const order = await storage.getOrderById(id);
      if (!order) {
        return res.status(404).json({ message: "Pedido no encontrado" });
      }
      
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: "Error al obtener pedido" });
    }
  });

  app.patch("/api/admin/orders/:id", requireAdminAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "ID de pedido inválido" });
      }
      
      const { status, paymentStatus } = req.body;
      
      if (!status && !paymentStatus) {
        return res.status(400).json({ message: "Estado requerido" });
      }
      
      const order = await storage.updateOrderStatus(id, status, paymentStatus);
      if (!order) {
        return res.status(404).json({ message: "Pedido no encontrado" });
      }
      
      res.json(order);
    } catch (error) {
      console.error("Error updating order:", error);
      res.status(500).json({ message: "Error al actualizar pedido" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
