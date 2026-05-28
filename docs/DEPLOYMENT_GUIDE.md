# MedaRent - Deployment Guide

## Local Development Setup

### Prerequisites
- Node.js 18+ (recommended: 22.x)
- PostgreSQL 14+
- npm or yarn

### 1. Clone & Install

```bash
git clone https://github.com/fanuelmg/medarent.git
cd medarent

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

```bash
# Create database
createdb medarent

# Or via psql
psql -U postgres -c "CREATE DATABASE medarent;"
```

### 3. Environment Variables

**Backend** (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/medarent
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880
FRONTEND_URL=http://localhost:3000
```

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Run Migrations

```bash
cd backend
npm run migrate
```

### 5. Start Development Servers

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Health: http://localhost:5000/api/health

### Default Admin Account
- Email: admin@medarent.com
- Password: Admin@123456

---

## Production Deployment

### Backend (Railway / Render)

1. **Create a PostgreSQL database** on your hosting provider
2. **Set environment variables:**
   - `DATABASE_URL` — Your production database URL
   - `JWT_SECRET` — Strong random secret (32+ characters)
   - `NODE_ENV=production`
   - `FRONTEND_URL` — Your Vercel frontend URL
   - `PORT` — Usually auto-assigned by the platform

3. **Build command:** `npm run build`
4. **Start command:** `npm start`

#### Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

#### Render
1. Create a new Web Service
2. Connect your GitHub repo
3. Set root directory to `backend`
4. Build: `npm install && npm run build`
5. Start: `npm start`

### Frontend (Vercel)

1. Import your GitHub repo on [vercel.com](https://vercel.com)
2. Set root directory to `frontend`
3. Set environment variable:
   - `NEXT_PUBLIC_API_URL` — Your backend production URL + `/api`
4. Deploy

```bash
# Or via CLI
npm i -g vercel
cd frontend
vercel --prod
```

---

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| PORT | No | 5000 | Backend server port |
| NODE_ENV | No | development | Environment mode |
| DATABASE_URL | Yes | — | PostgreSQL connection string |
| JWT_SECRET | Yes | — | JWT signing secret |
| JWT_EXPIRES_IN | No | 7d | Token expiration |
| UPLOAD_DIR | No | uploads | File upload directory |
| MAX_FILE_SIZE | No | 5242880 | Max upload size (bytes) |
| FRONTEND_URL | Yes | http://localhost:3000 | CORS origin |
| NEXT_PUBLIC_API_URL | Yes | — | Backend API URL (frontend) |

---

## Database Migrations

Migrations are in `database/migrations/` and run sequentially by filename.

```bash
cd backend
npm run migrate
```

To add a new migration, create a numbered SQL file:
```
database/migrations/007_your_migration.sql
```
