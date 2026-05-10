# RentalFlow 🏠

A rental housing platform that manages property discovery, visit scheduling, and move-in workflows — built for the ChaiCode Hackathon (Problem Statement 2).

**Live:** https://rentalflow-ruddy.vercel.app  
**GitHub:** https://github.com/bhupeshjoshi119/renthouse

---

## Project Overview

RentalFlow connects tenants with rental properties through a structured workflow — from browsing listings and scheduling visits to shortlisting and comparing properties. The platform is built with a decoupled frontend + backend architecture, deployed independently on Vercel.

---

## Features Implemented

### Tenant Side
- Browse property listings with filters (location, budget range, move-in date)
- Detailed property page with gallery, amenities, and rules
- Request property visit with status tracking
  - `Requested → Scheduled → Visited → Decision`
- Shortlist properties
- Compare 2–3 properties side by side

### Auth System
- Signup / Signin with JWT-based authentication
- Secure password hashing (HMAC SHA-256 + salt)
- Token blacklisting on logout
- Forgot password via OTP (Nodemailer / Ethereal)
- Reset password with OTP verification

### Operations
- Support ticket system (submit & track)
- Move-in checklist UI
- Visit request modal

### Admin Side
- Admin login with auth guard
- Ticket management dashboard
- Priority and status badge system
- Listing status management: `Draft → Review → Published`

### UI/UX
- Dark mode toggle (persisted)
- Responsive design with Tailwind CSS
- Smooth animations with Framer Motion
- Swiper-based image galleries

---

## Tech Stack

### Frontend
| Tech | Usage |
|------|-------|
| React 19 | UI framework |
| Vite | Build tool |
| TanStack Router | Client-side routing |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Swiper | Property image carousel |
| Lucide React | Icons |

### Backend (Auth Service)
| Tech | Usage |
|------|-------|
| Node.js + Express v5 | REST API server |
| TypeScript | Type safety |
| Drizzle ORM | Database ORM |
| PostgreSQL (Neon) | Serverless database |
| JWT (jsonwebtoken) | Auth tokens |
| Nodemailer | OTP email delivery | ethereal
| Zod | Request validation | 

### Infrastructure
| Service | Usage |
|---------|-------|
| Vercel | Frontend + Backend deployment |
| Neon | Serverless PostgreSQL |

---

## Database Schema

```
users              — id, firstName, lastName, email, password, salt, emailVerified
token_blacklist    — id, token (JWT blacklist on logout)
oauth              — id, userId, provider, providerId (future OAuth support)
password_reset     — id, userId, otp, expiresAt
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/signup` | ❌ | Register new user |
| POST | `/auth/signin` | ❌ | Login, returns JWT |
| GET | `/auth/me` | ✅ | Get current user profile |
| GET | `/auth/logout` | ✅ | Logout + blacklist token |
| POST | `/auth/forgot-password` | ❌ | Send OTP to email |
| POST | `/auth/reset-password` | ❌ | Reset password with OTP |

Base URL: `https://auth-service-pearl-tau.vercel.app`

---

## Local Setup

### Prerequisites
- Node.js 18+
- pnpm
- PostgreSQL (or Neon account) / drizzle 

### Backend (auth-service)

```bash
cd auth-service
pnpm install

# Create .env file
cp .env_example .env
# Fill in DATABASE_URL and JWT_SECRET

# Run migrations
pnpm db:migrate

# Start dev server
pnpm dev
```

### Frontend

```bash
cd frontend
pnpm install

# Start dev server (Vite proxy handles CORS automatically)
pnpm dev
```

Frontend runs on `http://localhost:5173`  
Backend runs on `http://localhost:8080`

> In development, Vite proxies `/api/*` to the backend — no CORS issues.

---

## Deployment

Both services are deployed on Vercel independently.

```bash
# Deploy backend
cd auth-service
vercel --prod

# Deploy frontend
cd frontend
vercel --prod
```

Frontend env var required on Vercel:
```
VITE_API_BASE_URL=https://auth-service-pearl-tau.vercel.app
```

---

## Author

**Bhupesh Joshi**  
Built individually for ChaiCode Hackathon 2025
