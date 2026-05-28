# MedaRent

**Ethiopia's First B2B Heavy Machinery Rental Marketplace**

MedaRent connects contractors with machinery owners across Ethiopia, replacing the fragmented "delala" system with a transparent digital marketplace for excavators, bulldozers, cranes, and more.

## Tech Stack

- **Frontend:** Next.js 14, Tailwind CSS, TypeScript
- **Backend:** Node.js, Express.js, TypeScript
- **Database:** PostgreSQL
- **Auth:** JWT with bcrypt password hashing

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### Setup

```bash
# Clone the repository
git clone https://github.com/fanuelmg/medarent.git
cd medarent

# Backend setup
cd backend
cp .env.example .env  # Edit with your database credentials
npm install
npm run migrate
npm run dev

# Frontend setup (new terminal)
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Admin login:** admin@medarent.com / Admin@123456

## Features

- **Marketplace** — Search & filter machinery by category, city, and price
- **Booking System** — Request, accept, reject, and complete bookings
- **Owner Dashboard** — Manage listings, images, and booking requests
- **Contractor Dashboard** — Track bookings and browse equipment
- **Admin Panel** — User management, listing moderation, analytics
- **Mobile Responsive** — Works on all screen sizes

## Documentation

Full documentation is available in the [docs/](./docs) folder:

- [Product Requirements](./docs/PRD.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [Business Logic](./docs/BUSINESS_LOGIC.md)
- [Contributing](./docs/CONTRIBUTING.md)

## Project Structure

```
medarent/
├── backend/          # Express.js TypeScript API
├── frontend/         # Next.js TypeScript web app
├── database/         # SQL migration files
├── docs/             # Full documentation
└── README.md
```

## License

Proprietary — MedaRent © 2025
