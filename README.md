# Full-Stack Secure Booking App

Production-ready full-stack project built with:
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB Atlas with Mongoose
- Authentication: JWT + bcrypt

## 1. Project Structure

```text
backend/
frontend/
README.md
```

## 2. Backend Highlights

- MVC architecture: models, controllers, routes, middleware
- REST API endpoints:
  - POST /api/auth/register
  - POST /api/auth/login
  - GET /api/users/profile (protected)
  - POST /api/bookings (protected)
  - GET /api/bookings/my (protected, dashboard helper)
- Security:
  - bcrypt password hashing
  - JWT auth middleware
  - Helmet + CORS
  - Input validation via express-validator
- Centralized error handling and 404 fallback

### Backend Environment

Create backend/.env from backend/.env.example:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

### Run Backend

```bash
cd backend
npm run dev
```

## 3. Frontend Highlights

- React Router pages:
  - /login
  - /signup
  - /dashboard (protected)
- Auth context with session bootstrap
- Axios instance with JWT bearer interceptor
- Responsive Tailwind UI with loading/error states
- Booking form + booking list in dashboard

### Frontend Environment

Create frontend/.env from frontend/.env.example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Run Frontend

```bash
cd frontend
npm run dev
```

## 4. Local Development Flow

1. Start backend on port 5000.
2. Start frontend on port 5173.
3. Register user from signup page.
4. Auto-login via returned token.
5. Access protected dashboard and create bookings.

## 5. API Testing Examples

### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"Password123"}'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"Password123"}'
```

### Profile (Protected)

```bash
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

## 6. Deployment Guide

### MongoDB Atlas

1. Create Atlas cluster.
2. Create DB user and password.
3. Add network access for your deployment providers.
4. Copy connection string into backend environment variable MONGODB_URI.

### Backend on Render

1. Create new Web Service from backend folder.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add environment variables:
   - NODE_ENV=production
   - PORT=10000 (or Render default)
   - MONGODB_URI
   - JWT_SECRET
   - JWT_EXPIRES_IN=1d
   - CLIENT_URL=https://your-frontend-domain.vercel.app
5. Deploy and verify `/health` endpoint.

### Frontend on Vercel

1. Import frontend project.
2. Framework preset: Vite.
3. Add environment variable:
   - VITE_API_BASE_URL=https://your-render-backend-domain/api
4. Deploy and test login/signup/dashboard flows.

## 7. Production Best Practices

- Never commit `.env` files.
- Use strong JWT secrets (32+ random chars).
- Use short token lifetime and consider refresh tokens for enterprise-grade auth.
- Restrict CORS to known frontend domains.
- Add rate limiting and request sanitization before production launch.
- Add integration tests for auth and protected routes.
- Add structured logging and monitoring (Render logs + uptime checks).

## 8. Common Pitfalls

- 401 errors due to missing/expired JWT in Authorization header.
- CORS errors when CLIENT_URL and frontend domain mismatch.
- Atlas connection failures from missing IP/network rules.
- Validation failures due to short passwords or invalid dates.

## 9. Suggested Next Enhancements

- Refresh token flow with secure httpOnly cookies
- Role-based admin route group
- CI pipeline (GitHub Actions) for build/test/deploy checks
- E2E tests with Playwright or Cypress
- API docs with Swagger/OpenAPI
# DekNek3D
