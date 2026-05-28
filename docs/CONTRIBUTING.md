# Contributing to MedaRent

## Getting Started

1. Fork and clone the repository
2. Follow the [Deployment Guide](./DEPLOYMENT_GUIDE.md) for local setup
3. Create a feature branch: `git checkout -b feature/your-feature`
4. Make your changes
5. Submit a pull request

## Project Structure

```
medarent/
├── backend/          # Express.js API server
│   └── src/
│       ├── config/       # Database and environment config
│       ├── controllers/  # Route handlers
│       ├── middleware/   # Auth, error handling, uploads
│       ├── models/       # Database queries
│       ├── routes/       # Route definitions
│       ├── services/     # Business logic
│       ├── types/        # TypeScript interfaces
│       └── validators/   # Input validation
├── frontend/         # Next.js web application
│   └── src/
│       ├── app/          # Pages (App Router)
│       ├── components/   # React components
│       ├── contexts/     # React contexts
│       ├── lib/          # API client & utilities
│       └── types/        # TypeScript types
├── database/         # SQL migrations
├── docs/             # Documentation
└── api/              # API specs (future)
```

## Code Conventions

### TypeScript
- Use strict mode
- Define interfaces for all data structures
- Use enums for fixed value sets
- Avoid `any` type — use `unknown` instead

### Backend
- Follow clean architecture: controllers → services → models
- Validate all inputs with express-validator
- Use parameterized SQL queries (never string interpolation)
- Handle errors with `AppError` class
- Use async/await consistently

### Frontend
- Use functional components with hooks
- Client components marked with `'use client'`
- Shared types imported from `@/types`
- API calls through `@/lib/api` client
- Use Tailwind utility classes for styling
- Reuse existing UI components from `@/components/ui`

## Adding a New Feature

### Backend
1. Define types in `src/types/index.ts`
2. Create/update model in `src/models/`
3. Implement business logic in `src/services/`
4. Create controller in `src/controllers/`
5. Add validators in `src/validators/`
6. Register routes in `src/routes/`
7. Add migration if schema changes

### Frontend
1. Add types in `src/types/index.ts`
2. Create component in `src/components/`
3. Create page in `src/app/`
4. Update navigation if needed

## Database Migrations

- Migrations are numbered sequentially: `001_`, `002_`, etc.
- Always use `IF NOT EXISTS` and `IF EXISTS` for idempotency
- Test migrations on a clean database before committing

## Commit Messages

Use conventional commits:
```
feat: add machinery search filters
fix: resolve booking date overlap check
docs: update API documentation
refactor: extract booking validation logic
```

## Questions?

Open an issue or reach out to the team.
