/**
 * API GATEWAY
 * ──────────────────────────────────────────────────────────────────────────────
 * This service sits between the browser and the internal microservices.
 * It receives requests from the frontend and forwards them to the correct service.
 *
 * Routes:
 *   GET /api/users      → forwards to User Service
 *   GET /api/products   → forwards to Product Service
 *   GET /health         → own health check
 *   GET /health/users   → proxy health check for User Service
 *   GET /health/products→ proxy health check for Product Service
 */

const express = require('express');
const axios   = require('axios');
const cors    = require('cors');

const app = express();

// ── Allow browser requests from the frontend ─────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Read service URLs from environment variables (set in docker-compose.yml) ──
const USER_SERVICE_URL    = process.env.USER_SERVICE_URL    || 'http://user-service:4000';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://product-service:5000';

// ── Helper: proxy a request to another service ────────────────────────────────
async function proxyTo(serviceUrl, path, res) {
  try {
    const response = await axios.get(`${serviceUrl}${path}`);
    res.json(response.data);
  } catch (error) {
    const status  = error.response?.status || 503;
    const message = error.response?.data?.message || error.message;
    res.status(status).json({ error: true, message, from: 'api-gateway' });
  }
}

// ── Routes ────────────────────────────────────────────────────────────────────

// Own health
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-gateway', timestamp: new Date().toISOString() });
});

// Proxy health checks
app.get('/health/users',    (req, res) => proxyTo(USER_SERVICE_URL,    '/health', res));
app.get('/health/products', (req, res) => proxyTo(PRODUCT_SERVICE_URL, '/health', res));

// Forward /api/users → User Service
app.get('/api/users', (req, res) => {
  console.log(`[API Gateway] Forwarding GET /api/users → ${USER_SERVICE_URL}/users`);
  proxyTo(USER_SERVICE_URL, '/users', res);
});

// Forward /api/products → Product Service
app.get('/api/products', (req, res) => {
  console.log(`[API Gateway] Forwarding GET /api/products → ${PRODUCT_SERVICE_URL}/products`);
  proxyTo(PRODUCT_SERVICE_URL, '/products', res);
});

// Catch-all for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: true, message: `Route ${req.path} not found in API Gateway` });
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ API Gateway running on http://localhost:${PORT}`);
  console.log(`   → User Service    : ${USER_SERVICE_URL}`);
  console.log(`   → Product Service : ${PRODUCT_SERVICE_URL}`);
});
