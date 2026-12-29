# CSE343 Web Development — Lab 10

**Student:** Ahmed Tamer Ahmed Elabd  
**ID:** 24p0189

Full-stack Task Manager built with **React (Vite)**, **Node.js + Express**, and **MongoDB**, containerized with **Docker** and **Docker Compose**, tested with **Jest + Supertest** via **GitHub Actions CI**, and deployed to **Railway (PaaS)** with **Wait for CI** enabled.

## Project Structure

- `server/` — Express API, Mongoose `Todo` model, `/api/health` endpoint, Jest + Supertest tests, and `Dockerfile`
- `client/` — React + Vite frontend with multi-stage `Dockerfile` (Node build + Caddy static server)
- `compose.yaml` — Multi-container Docker Compose setup (`mongo`, `backend`, `frontend`)
- `.github/workflows/ci.yml` — GitHub Actions CI pipeline (`npm ci`, `npm test`, `docker build`)

## Local Commands

```bash
# Run backend tests
cd server
npm ci
npm test

# Build and run backend container
cd server
docker build -t cse343-lab10-backend .
docker run -p 5000:5000 --env-file .env cse343-lab10-backend

# Run full stack with MongoDB via Docker Compose
docker compose up --build
```
