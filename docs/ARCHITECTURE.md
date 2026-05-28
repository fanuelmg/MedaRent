# MedaRent - Architecture Documentation

## System Architecture

```
┌─────────────────────┐     HTTPS      ┌─────────────────────┐     SQL      ┌──────────────┐
│   Next.js Frontend  │ ──────────────→ │  Express.js Backend │ ──────────→ │  PostgreSQL   │
│   (Vercel)          │ ← JSON/REST ── │  (Railway/Render)   │ ← ──────── │  Database     │
└─────────────────────┘                 └─────────────────────┘             └──────────────┘
                                               │
                                               ▼
                                        ┌──────────────┐
                                        │  File Storage │
                                        │  (Local/Cloud)│
                                        └──────────────┘
```

---

## Backend Architecture (Clean Architecture)

```
src/
├── server.ts          # Entry point
├── app.ts             # Express app configuration
├── config/            # Configuration layer
│   ├── env.ts         # Environment variables
│   ├── database.ts    # PostgreSQL connection pool
│   └── migrate.ts     # Migration runner
├── controllers/       # Request handlers (thin layer)
│   ├── auth.controller.ts
│   ├── machinery.controller.ts
│   ├── booking.controller.ts
│   └── admin.controller.ts
├── services/          # Business logic layer
│   ├── auth.service.ts
│   ├── machinery.service.ts
│   ├── booking.service.ts
│   └── admin.service.ts
├── models/            # Data access layer
│   ├── user.model.ts
│   ├── machinery.model.ts
│   └── booking.model.ts
├── middleware/         # Cross-cutting concerns
│   ├── auth.ts        # JWT authentication & RBAC
│   ├── errorHandler.ts # Global error handling
│   └── upload.ts      # File upload (multer)
├── routes/            # Route definitions
│   ├── auth.routes.ts
│   ├── machinery.routes.ts
│   ├── booking.routes.ts
│   └── admin.routes.ts
├── validators/        # Input validation (express-validator)
│   ├── auth.validator.ts
│   ├── machinery.validator.ts
│   ├── booking.validator.ts
│   └── validate.ts
├── types/             # TypeScript type definitions
│   └── index.ts
└── utils/             # Utility functions
```

### Layer Flow
```
Request → Route → Validator → Controller → Service → Model → Database
                                                       ↓
Response ← Controller ← Service ← Model ←────────── Result
```

- **Controllers**: Parse request, call service, return response. No business logic.
- **Services**: Contain all business rules, validations, and orchestration.
- **Models**: Raw SQL queries and database interactions. No business logic.

---

## Frontend Architecture

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with AuthProvider
│   ├── page.tsx            # Landing page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── marketplace/        # Public search page
│   ├── machinery/[id]/     # Machinery detail page
│   └── dashboard/
│       ├── contractor/     # Contractor dashboard & bookings
│       ├── owner/          # Owner dashboard, listings, bookings
│       └── admin/          # Admin dashboard, users, machinery, bookings
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── EmptyState.tsx
│   │   └── LoadingSpinner.tsx
│   ├── layout/             # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── DashboardLayout.tsx
│   ├── machinery/          # Machinery-specific components
│   │   ├── MachineryCard.tsx
│   │   └── SearchFilters.tsx
│   └── booking/
│       └── BookingForm.tsx
├── contexts/
│   └── AuthContext.tsx     # Authentication state management
├── lib/
│   ├── api.ts             # HTTP client
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts           # Shared TypeScript types
```

---

## Authentication Flow

```
1. User registers/logs in → Backend returns JWT token
2. Frontend stores token in localStorage
3. AuthContext loads on app mount, calls /auth/profile
4. Token sent as Bearer header on authenticated requests
5. Backend middleware verifies JWT and extracts user info
6. RBAC middleware checks user role against allowed roles
```

---

## Security Measures
- **Password hashing**: bcrypt with 12 salt rounds
- **JWT tokens**: Signed with secret, configurable expiry
- **CORS**: Restricted to frontend origin
- **Rate limiting**: 100 requests per 15 minutes per IP
- **Helmet**: Security headers
- **Input validation**: express-validator on all endpoints
- **SQL injection protection**: Parameterized queries (pg library)
- **File upload validation**: Type checking (JPEG, PNG, WebP only), size limits

---

## Scalability Considerations
- **Database**: Connection pooling (max 20), indexed columns for search
- **Stateless backend**: JWT auth allows horizontal scaling
- **Pagination**: All list endpoints support pagination
- **Modular codebase**: Easy to add new features without modifying existing code
- **Environment-based config**: Easy deployment to different environments
