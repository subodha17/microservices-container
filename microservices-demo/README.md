# 🐳 Microservices Demo App

A beginner-friendly containerized microservices application built with **Docker** and **Node.js**.

---

## 📐 Architecture

```
Browser (port 80)
    │
    ▼
┌─────────────────────────┐
│     Frontend (Nginx)     │  ← Static HTML/JS dashboard
│        port 80           │
└─────────────────────────┘
    │  (browser makes API calls to localhost:3000)
    ▼
┌─────────────────────────┐
│      API Gateway         │  ← Single entry point for all API requests
│        port 3000         │
└─────────────────────────┘
    │                  │
    ▼                  ▼
┌──────────┐     ┌──────────────┐
│  User    │     │   Product    │
│ Service  │     │   Service    │
│  :4000   │     │    :5000     │
└──────────┘     └──────────────┘
```

Each service runs in its **own Docker container**. They communicate via an internal Docker network (`microservices-net`). The browser can only see the Frontend and API Gateway — internal services are not directly accessible.

---

## 🚀 How to Run

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed
- That's it!

### Start all containers
```bash
# Clone or extract this folder, then:
cd microservices-demo

docker compose up --build
```

Wait ~30 seconds for all images to build. Then open:

| What                  | URL                          |
|-----------------------|------------------------------|
| 🖥️ Frontend Dashboard | http://localhost             |
| 🔀 API Gateway        | http://localhost:3000        |
| 👤 User Service (raw) | http://localhost:4000/users  |
| 📦 Product Service    | http://localhost:5000/products|

### Stop everything
```bash
docker compose down
```

---

## 📁 Project Structure

```
microservices-demo/
├── docker-compose.yml          ← Defines and connects all 4 services
│
├── frontend/
│   ├── Dockerfile              ← Uses Nginx to serve HTML
│   └── index.html              ← Dashboard UI
│
├── api-gateway/
│   ├── Dockerfile
│   ├── package.json
│   └── index.js                ← Routes /api/users and /api/products
│
├── user-service/
│   ├── Dockerfile
│   ├── package.json
│   └── index.js                ← Returns user data
│
└── product-service/
    ├── Dockerfile
    ├── package.json
    └── index.js                ← Returns product data
```

---

## 🔍 Key Concepts You're Practicing

| Concept | Where to see it |
|--------|----------------|
| **Container isolation** | Each service has its own `Dockerfile` |
| **Service discovery** | API Gateway calls `http://user-service:4000` — Docker resolves the hostname |
| **API Gateway pattern** | Browser only talks to one entry point (port 3000) |
| **Environment variables** | `USER_SERVICE_URL` set in `docker-compose.yml` |
| **Docker networking** | All containers share `microservices-net` bridge network |
| **Independent services** | Each service can be restarted independently |

---

## 🧪 Useful Commands

```bash
# View logs for all services
docker compose logs -f

# View logs for a specific service only
docker compose logs -f api-gateway
docker compose logs -f user-service

# Restart a single service (without restarting others)
docker compose restart user-service

# Scale a service (run 3 product-service instances)
docker compose up --scale product-service=3

# Check running containers
docker ps

# Go inside a container (like SSH)
docker exec -it user-service sh
```

---

## 💡 What to Try

1. **Stop one service** and watch the frontend show an error for just that section.
2. **View logs** in real time to see which service handles each request.
3. **Call services directly** via browser (e.g., http://localhost:4000/users) vs through the gateway (http://localhost:3000/api/users).
4. **Add a new product** by editing `product-service/index.js` and running `docker compose up --build`.
5. **Add a new service** (e.g., an Order Service on port 6000) and add a route in the API Gateway.
