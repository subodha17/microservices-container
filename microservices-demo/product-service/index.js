/**
 * PRODUCT SERVICE
 * ──────────────────────────────────────────────────────────────────────────────
 * Responsible ONLY for product data. Each microservice owns its own data.
 * This service knows nothing about users — that's the User Service's job.
 *
 * Routes:
 *   GET /products      → returns all products
 *   GET /products/:id  → returns a single product by ID
 *   GET /health        → health check
 */

const express = require('express');
const app     = express();
app.use(express.json());

// ── In-memory "database" ──────────────────────────────────────────────────────
const products = [
  { id: 1, name: 'Laptop Pro 15"',   price: 1299.99, category: 'Electronics',  stock: 45,  sku: 'ELEC-001' },
  { id: 2, name: 'Wireless Mouse',   price: 29.99,   category: 'Accessories',  stock: 120, sku: 'ACC-001'  },
  { id: 3, name: '4K Monitor 27"',   price: 499.99,  category: 'Electronics',  stock: 30,  sku: 'ELEC-002' },
  { id: 4, name: 'USB-C Hub 7-Port', price: 49.99,   category: 'Accessories',  stock: 75,  sku: 'ACC-002'  },
  { id: 5, name: 'Mechanical Keyboard', price: 149.99, category: 'Accessories', stock: 60, sku: 'ACC-003' },
  { id: 6, name: 'Webcam 1080p',     price: 79.99,   category: 'Electronics',  stock: 90,  sku: 'ELEC-003' },
  { id: 7, name: 'Desk Lamp LED',    price: 39.99,   category: 'Office',       stock: 200, sku: 'OFF-001'  },
  { id: 8, name: 'Laptop Stand',     price: 34.99,   category: 'Office',       stock: 150, sku: 'OFF-002'  },
];

// ── Routes ────────────────────────────────────────────────────────────────────

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'product-service', productCount: products.length, timestamp: new Date().toISOString() });
});

// Get all products (optional: filter by category via ?category=Electronics)
app.get('/products', (req, res) => {
  let result = products;
  if (req.query.category) {
    result = products.filter(p => p.category.toLowerCase() === req.query.category.toLowerCase());
  }
  console.log(`[Product Service] GET /products — returning ${result.length} products`);
  res.json(result);
});

// Get a single product by ID
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: true, message: `Product ${req.params.id} not found` });
  }
  res.json(product);
});

// Catch-all
app.use((req, res) => {
  res.status(404).json({ error: true, message: `Route ${req.path} not found in Product Service` });
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Product Service running on http://localhost:${PORT}`);
});
