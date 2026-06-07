/**
 * USER SERVICE
 * ──────────────────────────────────────────────────────────────────────────────
 * Responsible ONLY for user data. In a real app, this would connect to its own
 * database. Here we use in-memory data to keep things simple.
 *
 * Routes:
 *   GET /users        → returns all users
 *   GET /users/:id    → returns a single user by ID
 *   GET /health       → health check
 */

const express = require('express');
const app     = express();
app.use(express.json());

// ── In-memory "database" ──────────────────────────────────────────────────────
const users = [
  { id: 1, name: 'Alice Johnson',  email: 'alice@example.com',  role: 'Admin',   joinedAt: '2023-01-10' },
  { id: 2, name: 'Bob Smith',      email: 'bob@example.com',    role: 'User',    joinedAt: '2023-03-22' },
  { id: 3, name: 'Carol Davis',    email: 'carol@example.com',  role: 'Manager', joinedAt: '2023-06-01' },
  { id: 4, name: 'Dave Wilson',    email: 'dave@example.com',   role: 'User',    joinedAt: '2024-01-15' },
  { id: 5, name: 'Eva Martinez',   email: 'eva@example.com',    role: 'Admin',   joinedAt: '2024-03-08' },
  { id: 6, name: 'Frank Thompson', email: 'frank@example.com',  role: 'User',    joinedAt: '2024-07-19' },
];

// ── Routes ────────────────────────────────────────────────────────────────────

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'user-service', userCount: users.length, timestamp: new Date().toISOString() });
});

// Get all users
app.get('/users', (req, res) => {
  console.log(`[User Service] GET /users — returning ${users.length} users`);
  res.json(users);
});

// Get a single user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: true, message: `User ${req.params.id} not found` });
  }
  res.json(user);
});

// Catch-all
app.use((req, res) => {
  res.status(404).json({ error: true, message: `Route ${req.path} not found in User Service` });
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`✅ User Service running on http://localhost:${PORT}`);
});
