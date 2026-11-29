import { pool } from "./db.js";
import express from "express";
import cors from "cors";
import "dotenv/config";
import bcrypt from "bcryptjs";
import validator from "validator";
import jwt from "jsonwebtoken";
import { authenticateToken } from "./middleware/authMiddleware.js";
import { randomBytes, createHash } from "node:crypto";
import { sendEmail } from "./utils/email.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
const app = express();

// ========================================
// BACKEND SECURITY CONFIGURATION
// ========================================

app.disable("x-powered-by");

app.use(helmet());

// General API rate limit

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later."
  }
});

// Login brute-force protection

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later."
  }
});

// Registration protection

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many registration attempts."
  }
});

// Password reset protection

const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many password reset requests. Please try again later."
  }
});

const resetPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many password reset attempts."
  }
});

app.use("/api", apiLimiter);

app.use("/api/auth/login", loginLimiter);

app.use("/api/auth/register", registerLimiter);

app.use("/api/auth/forgot-password", forgotPasswordLimiter);

app.use("/api/auth/reset-password", resetPasswordLimiter);

// Block public product modification

app.use("/api/products", (req, res, next) => {
  if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    return res.status(403).json({
      success: false,
      message: "Product modification is not publicly allowed."
    });
  }

  next();
});
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "LuxeLane Backend API is running!"
  });
});


/* ========================================
   USER REGISTRATION API
======================================== */

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } =
      req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    if (name.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name cannot exceed 100 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (
      !validator.isEmail(normalizedEmail) ||
      normalizedEmail.length > 255
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address"
      });
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters and no more than 72 bytes"
      });
    }

    if (
      confirmPassword !== undefined &&
      confirmPassword !== password
    ) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match"
      });
    }

    const existingUser = await pool.query(
      "SELECT id FROM users WHERE LOWER(email) = $1",
      [normalizedEmail]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email is already registered"
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name.trim(), normalizedEmail, passwordHash]
    );

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: result.rows[0]
    });

  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Email is already registered"
      });
    }

    console.error("Registration API Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create account"
    });
  }
});


/* ========================================
   USER LOGIN API
======================================== */

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail.length > 255 ||
      !validator.isEmail(normalizedEmail) ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const result = await pool.query(
      `SELECT id, name, email, password_hash
       FROM users
       WHERE LOWER(email) = $1`,
      [normalizedEmail]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const user = result.rows[0];

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h"
      }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login API Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to login"
    });
  }
});


/* ========================================
   FORGOT PASSWORD API
======================================== */

app.post("/api/auth/forgot-password", async (req, res) => {
  let tokenHash;
  let client;

  const genericMessage =
    "If an account exists, a password reset link has been sent.";

  try {
    const { email } = req.body || {};

    if (
      typeof email !== "string" ||
      !email.trim() ||
      email.trim().length > 255 ||
      !validator.isEmail(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const result = await pool.query(
      `SELECT id, name, email
       FROM users
       WHERE LOWER(email) = $1`,
      [normalizedEmail]
    );

    if (result.rows.length === 0) {
      return res.status(200).json({
        success: true,
        message: genericMessage
      });
    }

    const user = result.rows[0];

    const resetToken = randomBytes(32).toString("hex");

    tokenHash = createHash("sha256")
      .update(resetToken)
      .digest("hex");

    client = await pool.connect();

    await client.query("BEGIN");

    await client.query(
      "SELECT id FROM users WHERE id = $1 FOR UPDATE",
      [user.id]
    );

    await client.query(
      `DELETE FROM password_reset_tokens
       WHERE user_id = $1`,
      [user.id]
    );

    await client.query(
      `INSERT INTO password_reset_tokens
       (user_id, token_hash, expires_at)
       VALUES ($1, $2, CURRENT_TIMESTAMP + INTERVAL '15 minutes')`,
      [user.id, tokenHash]
    );

    await client.query("COMMIT");

    client.release();
    client = null;

    const frontendUrl =
      process.env.FRONTEND_URL || "http://localhost:5173";

    const resetUrl =
      `${frontendUrl.replace(/\/$/, "")}/reset-password?token=${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: "Reset Your LuxeLane Password",

      text: `Reset your LuxeLane password using this link: ${resetUrl}. This link expires in 15 minutes.`,

      html: `
        <div style="font-family:Arial,sans-serif;
                    max-width:600px;
                    margin:auto;
                    padding:30px;
                    background:#fffaf8;
                    color:#30201d;">

          <h1 style="color:#bd5968;text-align:center;">
            LuxeLane
          </h1>

          <h2>Reset Your Password</h2>

          <p>We received a request to reset your password.</p>

          <p>Click the button below to create a new password.</p>

          <a href="${resetUrl}"
             style="display:inline-block;
                    background:#bd5968;
                    color:white;
                    padding:14px 28px;
                    border-radius:30px;
                    text-decoration:none;">
            Reset Password
          </a>

          <p>This link expires in 15 minutes.</p>

          <p>If you did not request a password reset,
             please ignore this email.</p>

          <hr>

          <p>LuxeLane Customer Care</p>
        </div>
      `
    });

    return res.status(200).json({
      success: true,
      message: genericMessage
    });

  } catch (error) {
    if (client) {
      await client.query("ROLLBACK").catch(() => {});
      client.release();
      client = null;
    }

    if (tokenHash) {
      await pool.query(
        "DELETE FROM password_reset_tokens WHERE token_hash = $1",
        [tokenHash]
      ).catch(() => {});
    }

    console.error("Forgot Password API Error:", error.message);

    return res.status(200).json({
      success: true,
      message: genericMessage
    });
  }
});

app.post("/api/auth/reset-password", async (req, res) => {
  let client;

  try {
    const { token, password, confirmPassword } = req.body || {};

    if (
      typeof token !== "string" ||
      typeof password !== "string" ||
      !/^[a-f0-9]{64}$/i.test(token)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid reset token or password"
      });
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters and no more than 72 bytes"
      });
    }

    if (confirmPassword !== password) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match"
      });
    }

    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const passwordHash = await bcrypt.hash(password, 12);

    client = await pool.connect();

    await client.query("BEGIN");

    const tokenResult = await client.query(
      `SELECT user_id
       FROM password_reset_tokens
       WHERE token_hash = $1
         AND expires_at > CURRENT_TIMESTAMP
         AND used_at IS NULL`,
      [tokenHash]
    );

    if (tokenResult.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset link"
      });
    }

    const userId = tokenResult.rows[0].user_id;

    await client.query(
      "SELECT id FROM users WHERE id = $1 FOR UPDATE",
      [userId]
    );

    const result = await client.query(
      `UPDATE password_reset_tokens
       SET used_at = CURRENT_TIMESTAMP
       WHERE token_hash = $1
         AND user_id = $2
         AND expires_at > clock_timestamp()
         AND used_at IS NULL
       RETURNING user_id`,
      [tokenHash, userId]
    );

    if (result.rows.length === 0) {
      await client.query("ROLLBACK");

      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset link"
      });
    }

    await client.query(
      `UPDATE users
       SET password_hash = $1
       WHERE id = $2`,
      [passwordHash, userId]
    );

    await client.query(
      `UPDATE password_reset_tokens
       SET used_at = CURRENT_TIMESTAMP
       WHERE user_id = $1
         AND used_at IS NULL`,
      [userId]
    );

    await client.query("COMMIT");

    return res.status(200).json({
      success: true,
      message: "Password reset successfully. Please sign in."
    });

  } catch (error) {
    if (client) {
      await client.query("ROLLBACK").catch(() => {});
    }

    console.error(
      "Reset Password API Error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to reset password"
    });

  } finally {
    if (client) client.release();
  }
});

app.get("/api/auth/profile", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, created_at
       FROM users
       WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      user: result.rows[0]
    });

  } catch (error) {
    console.error("Profile API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch profile"
    });
  }
});



app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT current_database() AS database"
    );

    res.json({
      success: true,
      message: "PostgreSQL connected successfully!",
      database: result.rows[0].database,
    });
  } catch (error) {
    console.error("Database connection error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, description, price, category,
              image, stock, created_at
       FROM products
       ORDER BY id ASC`
    );

    res.json({
      success: true,
      count: result.rows.length,
      products: result.rows,
    });
  } catch (error) {
    console.error("Products API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch products",
    });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const result = await pool.query(
      `SELECT id, name, description, price, category,
              image, stock, created_at
       FROM products
       WHERE id = $1`,
      [productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      product: result.rows[0],
    });

  } catch (error) {
    console.error("Product Details API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch product",
    });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      image,
      stock = 0
    } = req.body;

    if (
      !name ||
      !category ||
      price === undefined ||
      price === null ||
      name.trim() === "" ||
      category.trim() === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, price and category are required"
      });
    }

    const productPrice = Number(price);
    const productStock = Number(stock);

    if (!Number.isFinite(productPrice) || productPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a valid non-negative number"
      });
    }

    if (!Number.isInteger(productStock) || productStock < 0) {
      return res.status(400).json({
        success: false,
        message: "Stock must be a non-negative integer"
      });
    }

    const result = await pool.query(
      `INSERT INTO products
       (name, description, price, category, image, stock)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        name.trim(),
        description || null,
        productPrice,
        category.trim(),
        image || null,
        productStock
      ]
    );

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: result.rows[0]
    });

  } catch (error) {
    console.error("Add Product API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to add product"
    });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const {
      name,
      description,
      price,
      category,
      image,
      stock
    } = req.body;

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required"
      });
    }

    const existing = await pool.query(
      "SELECT * FROM products WHERE id = $1",
      [productId]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const oldProduct = existing.rows[0];

    const updatedName = name !== undefined ? name : oldProduct.name;
    const updatedDescription = description !== undefined ? description : oldProduct.description;
    const updatedPrice = price !== undefined ? Number(price) : Number(oldProduct.price);
    const updatedCategory = category !== undefined ? category : oldProduct.category;
    const updatedImage = image !== undefined ? image : oldProduct.image;
    const updatedStock = stock !== undefined ? Number(stock) : oldProduct.stock;

    if (
      typeof updatedName !== "string" ||
      updatedName.trim() === "" ||
      typeof updatedCategory !== "string" ||
      updatedCategory.trim() === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid name and category are required"
      });
    }

    if (!Number.isFinite(updatedPrice) || updatedPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product price"
      });
    }

    if (!Number.isInteger(updatedStock) || updatedStock < 0) {
      return res.status(400).json({
        success: false,
        message: "Stock must be a non-negative integer"
      });
    }

    const result = await pool.query(
      `UPDATE products
       SET name = $1,
           description = $2,
           price = $3,
           category = $4,
           image = $5,
           stock = $6
       WHERE id = $7
       RETURNING *`,
      [
        updatedName.trim(),
        updatedDescription,
        updatedPrice,
        updatedCategory.trim(),
        updatedImage,
        updatedStock,
        productId
      ]
    );

    res.json({
      success: true,
      message: "Product updated successfully",
      product: result.rows[0]
    });

  } catch (error) {
    console.error("Update Product API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update product"
    });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const result = await pool.query(
      `DELETE FROM products
       WHERE id = $1
       RETURNING *`,
      [productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully",
      product: result.rows[0]
    });

  } catch (error) {
    console.error("Delete Product API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to delete product"
    });
  }
});

/* ========================================
   SHOPPING CART BACKEND APIs
======================================== */

// 1. GET CUSTOMER CART

app.get("/api/cart", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        c.id AS cart_item_id,
        c.product_id,
        c.quantity,
        p.name,
        p.price,
        p.image,
        p.category,
        p.stock,
        (p.price * c.quantity) AS subtotal
       FROM cart_items c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = $1
       ORDER BY c.created_at DESC`,
      [req.user.id]
    );

    const subtotal = result.rows.reduce(
      (total, item) => total + Number(item.subtotal),
      0
    );

    return res.status(200).json({
      success: true,
      items: result.rows,
      totalItems: result.rows.reduce(
        (total, item) => total + item.quantity,
        0
      ),
      subtotal: Number(subtotal.toFixed(2))
    });

  } catch (error) {
    console.error("Get Cart Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load cart"
    });
  }
});


// 2. ADD PRODUCT TO CART

app.post("/api/cart", authenticateToken, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      productId > 2147483647 ||
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      quantity > 2147483647
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product or quantity"
      });
    }

    const product = await pool.query(
      "SELECT id, stock FROM products WHERE id = $1",
      [productId]
    );

    if (product.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const result = await pool.query(
      `INSERT INTO cart_items
        (user_id, product_id, quantity)
       SELECT $1, id, $3
       FROM products
       WHERE id = $2 AND stock >= $3
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET
         quantity = cart_items.quantity + EXCLUDED.quantity,
         updated_at = CURRENT_TIMESTAMP
       WHERE cart_items.quantity <=
         (SELECT stock FROM products WHERE id = $2)
         - EXCLUDED.quantity
       RETURNING *`,
      [req.user.id, productId, quantity]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available stock"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      item: result.rows[0]
    });

  } catch (error) {
    console.error("Add Cart Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to add product to cart"
    });
  }
});


// 3. UPDATE CART QUANTITY

app.put("/api/cart/:productId", authenticateToken, async (req, res) => {
  try {
    const productId = Number(req.params.productId);
    const { quantity } = req.body;

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      productId > 2147483647 ||
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      quantity > 2147483647
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product or quantity"
      });
    }

    const result = await pool.query(
      `UPDATE cart_items c
       SET quantity = $1,
           updated_at = CURRENT_TIMESTAMP
       FROM products p
       WHERE c.product_id = p.id
         AND c.user_id = $2
         AND c.product_id = $3
         AND p.stock >= $1
       RETURNING c.*`,
      [quantity, req.user.id, productId]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart item not found or insufficient stock"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cart quantity updated successfully",
      item: result.rows[0]
    });

  } catch (error) {
    console.error("Update Cart Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update cart"
    });
  }
});


// 4. REMOVE PRODUCT FROM CART

app.delete("/api/cart/:productId", authenticateToken, async (req, res) => {
  try {
    const productId = Number(req.params.productId);

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      productId > 2147483647
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const result = await pool.query(
      `DELETE FROM cart_items
       WHERE user_id = $1 AND product_id = $2
       RETURNING id`,
      [req.user.id, productId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Cart item not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product removed from cart"
    });

  } catch (error) {
    console.error("Remove Cart Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to remove cart item"
    });
  }
});


// 5. CLEAR CUSTOMER CART

app.delete("/api/cart", authenticateToken, async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM cart_items WHERE user_id = $1",
      [req.user.id]
    );

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully"
    });

  } catch (error) {
    console.error("Clear Cart Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to clear cart"
    });
  }
});

/* ========================================
   WISHLIST BACKEND APIs
======================================== */

// 1. GET CUSTOMER WISHLIST

app.get("/api/wishlist", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         w.id AS wishlist_item_id,
         p.id,
         p.name,
         p.description,
         p.price,
         p.category,
         p.image,
         p.stock,
         w.created_at AS added_at
       FROM wishlist_items w
       JOIN products p ON p.id = w.product_id
       WHERE w.user_id = $1
       ORDER BY w.created_at DESC`,
      [req.user.id]
    );

    return res.status(200).json({
      success: true,
      items: result.rows,
      totalItems: result.rows.length
    });

  } catch (error) {
    console.error("Get Wishlist Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load wishlist"
    });
  }
});


// 2. ADD PRODUCT TO WISHLIST

app.post("/api/wishlist", authenticateToken, async (req, res) => {
  try {
    const { productId } = req.body;

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      productId > 2147483647
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = await pool.query(
      "SELECT id FROM products WHERE id = $1",
      [productId]
    );

    if (product.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    await pool.query(
      `INSERT INTO wishlist_items (user_id, product_id)
       VALUES ($1, $2)
       ON CONFLICT (user_id, product_id) DO NOTHING`,
      [req.user.id, productId]
    );

    return res.status(200).json({
      success: true,
      message: "Product added to wishlist"
    });

  } catch (error) {
    console.error("Add Wishlist Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to add product to wishlist"
    });
  }
});


// 3. REMOVE PRODUCT FROM WISHLIST

app.delete(
  "/api/wishlist/:productId",
  authenticateToken,
  async (req, res) => {
    try {
      const productId = Number(req.params.productId);

      if (
        !Number.isInteger(productId) ||
        productId <= 0 ||
        productId > 2147483647
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID"
        });
      }

      const result = await pool.query(
        `DELETE FROM wishlist_items
         WHERE user_id = $1 AND product_id = $2
         RETURNING id`,
        [req.user.id, productId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Wishlist item not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Product removed from wishlist"
      });

    } catch (error) {
      console.error("Remove Wishlist Error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to remove wishlist item"
      });
    }
  }
);


// 4. CLEAR CUSTOMER WISHLIST

app.delete("/api/wishlist", authenticateToken, async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM wishlist_items WHERE user_id = $1",
      [req.user.id]
    );

    return res.status(200).json({
      success: true,
      message: "Wishlist cleared successfully"
    });

  } catch (error) {
    console.error("Clear Wishlist Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to clear wishlist"
    });
  }
});

/* ========================================
   CHECKOUT & ORDER MANAGEMENT APIs
======================================== */

// 1. PLACE NEW ORDER

app.post("/api/orders", authenticateToken, async (req, res) => {
  let client;

  try {
    const {
      fullName,
      email,
      phone,
      address,
      city,
      postalCode,
      country,
      paymentMethod = "cod"
    } = req.body || {};

    const fields = [
      [fullName, 150],
      [email, 255],
      [phone, 30],
      [address, 1000],
      [city, 100],
      [postalCode, 30],
      [country, 100]
    ];

    if (
      fields.some(([value, max]) =>
        typeof value !== "string" ||
        !value.trim() ||
        value.trim().length > max
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid shipping details"
      });
    }

    if (!validator.isEmail(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address"
      });
    }

    if (!/^[+\d\s().-]{7,30}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number"
      });
    }

    if (!["cod", "demo"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method"
      });
    }

    client = await pool.connect();

    await client.query("BEGIN");

    // Prevent simultaneous checkout for same customer

    await client.query(
      "SELECT id FROM users WHERE id = $1 FOR UPDATE",
      [req.user.id]
    );

    // Load cart and lock product stock

    const cartResult = await client.query(
      `SELECT
         c.product_id,
         c.quantity,
         p.name,
         p.image,
         p.price,
         p.stock,
         (p.price * c.quantity) AS subtotal
       FROM cart_items c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = $1
       ORDER BY p.id
       FOR UPDATE OF c, p`,
      [req.user.id]
    );

    const items = cartResult.rows;

    if (items.length === 0) {
      await client.query("ROLLBACK");

      return res.status(400).json({
        success: false,
        message: "Your shopping cart is empty"
      });
    }

    // Validate available stock

    for (const item of items) {
      if (item.quantity > item.stock) {
        await client.query("ROLLBACK");

        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.name}`
        });
      }
    }

    // Calculate totals using database prices

    const subtotalCents = items.reduce(
      (total, item) =>
        total + Math.round(Number(item.price) * 100)
        * item.quantity,
      0
    );

    // Free shipping on orders of $100 or above

    const shippingCents =
      subtotalCents >= 10000 ? 0 : 599;

    const totalCents = subtotalCents + shippingCents;

    const subtotal = (subtotalCents / 100).toFixed(2);
    const shippingCost = (shippingCents / 100).toFixed(2);
    const totalAmount = (totalCents / 100).toFixed(2);

    const orderNumber =
      "LL-" +
      Date.now() +
      "-" +
      randomBytes(4).toString("hex").toUpperCase();

    const paymentStatus =
      paymentMethod === "demo"
        ? "demo_paid"
        : "pending";

    // Create order

    const orderResult = await client.query(
      `INSERT INTO orders (
        user_id,
        order_number,
        full_name,
        email,
        phone,
        address,
        city,
        postal_code,
        country,
        subtotal,
        shipping_cost,
        total_amount,
        payment_method,
        payment_status,
        order_status
      )
      VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10,
        $11, $12, $13, $14, $15
      )
      RETURNING *`,
      [
        req.user.id,
        orderNumber,
        fullName.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        address.trim(),
        city.trim(),
        postalCode.trim(),
        country.trim(),
        subtotal,
        shippingCost,
        totalAmount,
        paymentMethod,
        paymentStatus,
        "confirmed"
      ]
    );

    const order = orderResult.rows[0];

    // Save order items and reduce stock

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (
          order_id,
          product_id,
          product_name,
          product_image,
          price,
          quantity,
          subtotal
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [
          order.id,
          item.product_id,
          item.name,
          item.image,
          item.price,
          item.quantity,
          item.subtotal
        ]
      );

      const stockResult = await client.query(
        `UPDATE products
         SET stock = stock - $1
         WHERE id = $2 AND stock >= $1
         RETURNING id`,
        [item.quantity, item.product_id]
      );

      if (stockResult.rowCount !== 1) {
        throw new Error("Stock update failed");
      }
    }

    // Remove purchased products from cart

    await client.query(
      `DELETE FROM cart_items
       WHERE user_id = $1
       AND product_id = ANY($2::integer[])`,
      [
        req.user.id,
        items.map(item => item.product_id)
      ]
    );

    await client.query("COMMIT");

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
      items
    });

  } catch (error) {
    if (client) {
      await client.query("ROLLBACK").catch(() => {});
    }

    console.error("Place Order Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to place order"
    });

  } finally {
    if (client) client.release();
  }
});


// 2. GET CUSTOMER ORDER HISTORY

app.get("/api/orders", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         o.id,
         o.order_number,
         o.subtotal,
         o.shipping_cost,
         o.total_amount,
         o.payment_method,
         o.payment_status,
         o.order_status,
         o.created_at,
         COALESCE(
           (SELECT SUM(quantity)
            FROM order_items
            WHERE order_id = o.id), 0
         ) AS total_items
       FROM orders o
       WHERE o.user_id = $1
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );

    return res.status(200).json({
      success: true,
      orders: result.rows,
      totalOrders: result.rows.length
    });

  } catch (error) {
    console.error("Order History Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load orders"
    });
  }
});


// 3. GET SINGLE ORDER DETAILS

app.get("/api/orders/:id", authenticateToken, async (req, res) => {
  try {
    const orderId = Number(req.params.id);

    if (
      !Number.isInteger(orderId) ||
      orderId <= 0 ||
      orderId > 2147483647
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    const result = await pool.query(
      `SELECT * FROM orders
       WHERE id = $1 AND user_id = $2`,
      [orderId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    const items = await pool.query(
      `SELECT * FROM order_items
       WHERE order_id = $1
       ORDER BY id`,
      [orderId]
    );

    return res.status(200).json({
      success: true,
      order: result.rows[0],
      items: items.rows
    });

  } catch (error) {
    console.error("Order Details Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to load order details"
    });
  }
});


// 4. TRACK CUSTOMER ORDER

app.get(
  "/api/orders/track/:orderNumber",
  authenticateToken,
  async (req, res) => {
    try {
      const orderNumber =
        req.params.orderNumber.trim().toUpperCase();

      if (!orderNumber || orderNumber.length > 50) {
        return res.status(400).json({
          success: false,
          message: "Invalid order number"
        });
      }

      const result = await pool.query(
        `SELECT
           order_number,
           order_status,
           payment_status,
           payment_method,
           total_amount,
           city,
           country,
           created_at
         FROM orders
         WHERE order_number = $1
         AND user_id = $2`,
        [orderNumber, req.user.id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Order not found"
        });
      }

      return res.status(200).json({
        success: true,
        tracking: result.rows[0]
      });

    } catch (error) {
      console.error("Order Tracking Error:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to track order"
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(`LuxeLane Backend running on port ${PORT}`);
});

