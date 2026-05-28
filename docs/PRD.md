# MedaRent - Product Requirements Document

## 1. Product Overview

**MedaRent** is Ethiopia's first B2B heavy machinery rental marketplace platform. It connects contractors who need heavy equipment with machinery owners who have idle assets, replacing the fragmented "delala" (broker) system with a transparent digital marketplace.

### Vision
Digitize Ethiopia's heavy machinery rental market to increase utilization, reduce costs, and create a transparent marketplace for all stakeholders.

### Target Users
1. **Contractors** — Construction companies and project managers seeking heavy machinery
2. **Machinery Owners** — Equipment owners looking to monetize idle assets
3. **Platform Administrators** — MedaRent staff managing the marketplace

---

## 2. User Stories

### Contractor Stories
- As a contractor, I want to search for machinery by category, city, and price so I can find equipment that fits my project needs.
- As a contractor, I want to view detailed machinery listings with photos and pricing so I can make informed decisions.
- As a contractor, I want to submit booking requests with specific dates so I can secure equipment for my project timeline.
- As a contractor, I want to track the status of my booking requests so I know when equipment is confirmed.

### Machinery Owner Stories
- As an owner, I want to create listings with photos, descriptions, and pricing so contractors can discover my equipment.
- As an owner, I want to manage the availability of my machinery so I don't receive requests for unavailable equipment.
- As an owner, I want to review and accept/reject booking requests so I maintain control over my assets.
- As an owner, I want to see a dashboard of my listings and booking requests for easy management.

### Admin Stories
- As an admin, I want to view platform statistics so I can monitor marketplace health.
- As an admin, I want to manage users (activate/deactivate) so I can moderate the platform.
- As an admin, I want to remove inappropriate listings so I can maintain marketplace quality.
- As an admin, I want to monitor all bookings so I can identify and resolve issues.

---

## 3. Core Features (MVP)

### 3.1 Authentication
- Email/password registration with role selection (contractor or owner)
- JWT-based login with token persistence
- Role-based access control (RBAC) for route protection
- Profile viewing

### 3.2 Machinery Listings
- Create/edit/delete listings (owners only)
- Multi-image upload (up to 5 images per listing)
- Toggle availability status
- Listing details: title, category, city, daily rental price, description

### 3.3 Search & Discovery
- Full-text search across titles and descriptions
- Filter by: category, city, price range
- Paginated results (12 items per page)
- Public access (no login required to browse)

### 3.4 Booking Workflow
- Submit booking request with dates and optional message
- Automatic total price calculation
- Date overlap validation
- Owner accept/reject/complete actions
- Booking status tracking for both parties

### 3.5 Admin Panel
- Platform statistics dashboard
- User management (view, activate/deactivate)
- Machinery moderation (view, remove)
- Booking monitoring (view all bookings)

---

## 4. Machinery Categories
- Excavator
- Bulldozer
- Loader
- Grader
- Crane
- Dump Truck
- Lowbed Trailer

---

## 5. Booking Status Flow

```
[Contractor submits] → PENDING → [Owner accepts] → ACCEPTED → [Owner completes] → COMPLETED
                                → [Owner rejects] → REJECTED
```

---

## 6. Non-Functional Requirements
- Mobile responsive design
- Page load time < 3 seconds
- Secure password hashing (bcrypt, 12 rounds)
- Input validation on all forms
- Rate limiting on API endpoints
- CORS configuration for frontend-backend communication

---

## 7. Out of Scope (MVP)
- Payment processing / escrow
- Real-time chat/messaging
- GPS tracking
- AI recommendations
- Mobile native apps
- Advanced analytics
- Multi-language support
- Reviews and ratings
