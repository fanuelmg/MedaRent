# MedaRent - Database Schema Documentation

## Overview
MedaRent uses PostgreSQL with the `uuid-ossp` extension for UUID primary keys. The schema consists of 4 tables with proper foreign key relationships, indexes, and constraints.

---

## Entity Relationship Diagram

```
users (1) ──── (N) machinery (1) ──── (N) machinery_images
  │                    │
  │                    │
  (1)                 (1)
  │                    │
  (N)                 (N)
bookings ─────────────┘
```

---

## Tables

### 1. `users`

Stores all platform users (contractors, owners, admins).

| Column       | Type                      | Constraints                     | Description                |
|-------------|---------------------------|---------------------------------|----------------------------|
| id          | UUID                      | PK, DEFAULT uuid_generate_v4()  | Unique identifier          |
| full_name   | VARCHAR(100)              | NOT NULL                        | User's full name           |
| phone_number| VARCHAR(20)               | NOT NULL                        | Phone number               |
| email       | VARCHAR(255)              | UNIQUE, NOT NULL                | Email address              |
| password    | VARCHAR(255)              | NOT NULL                        | bcrypt hashed password     |
| role        | ENUM(contractor,owner,admin) | NOT NULL, DEFAULT 'contractor' | User role               |
| is_active   | BOOLEAN                   | NOT NULL, DEFAULT true          | Account status             |
| created_at  | TIMESTAMP WITH TIME ZONE  | DEFAULT NOW()                   | Registration timestamp     |
| updated_at  | TIMESTAMP WITH TIME ZONE  | DEFAULT NOW()                   | Last update timestamp      |

**Indexes:** `idx_users_email` (email), `idx_users_role` (role)

---

### 2. `machinery`

Stores equipment listings created by owners.

| Column              | Type          | Constraints                    | Description              |
|--------------------|---------------|--------------------------------|--------------------------|
| id                 | UUID          | PK, DEFAULT uuid_generate_v4() | Unique identifier        |
| owner_id           | UUID          | FK → users(id), ON DELETE CASCADE | Listing owner         |
| title              | VARCHAR(200)  | NOT NULL                       | Listing title            |
| category           | ENUM          | NOT NULL                       | Equipment category       |
| city               | VARCHAR(100)  | NOT NULL                       | Equipment location       |
| daily_rental_price | DECIMAL(12,2) | NOT NULL, CHECK >= 0           | Price per day in ETB     |
| description        | TEXT          | NOT NULL                       | Detailed description     |
| availability_status| BOOLEAN       | NOT NULL, DEFAULT true         | Currently available?     |
| created_at         | TIMESTAMP     | DEFAULT NOW()                  | Creation timestamp       |
| updated_at         | TIMESTAMP     | DEFAULT NOW()                  | Last update timestamp    |

**Categories:** excavator, bulldozer, loader, grader, crane, dump_truck, lowbed_trailer

**Indexes:** owner_id, category, city, availability_status, daily_rental_price

---

### 3. `machinery_images`

Stores images associated with machinery listings.

| Column       | Type         | Constraints                           | Description            |
|-------------|--------------|---------------------------------------|------------------------|
| id          | UUID         | PK, DEFAULT uuid_generate_v4()        | Unique identifier      |
| machinery_id| UUID         | FK → machinery(id), ON DELETE CASCADE | Parent listing         |
| image_url   | VARCHAR(500) | NOT NULL                              | Image file path/URL    |
| is_primary  | BOOLEAN      | NOT NULL, DEFAULT false               | Primary display image  |
| created_at  | TIMESTAMP    | DEFAULT NOW()                         | Upload timestamp       |

**Indexes:** `idx_machinery_images_machinery` (machinery_id)

---

### 4. `bookings`

Stores booking requests between contractors and machinery owners.

| Column        | Type          | Constraints                           | Description              |
|--------------|---------------|---------------------------------------|--------------------------|
| id           | UUID          | PK, DEFAULT uuid_generate_v4()        | Unique identifier        |
| machinery_id | UUID          | FK → machinery(id), ON DELETE CASCADE | Booked equipment         |
| contractor_id| UUID          | FK → users(id), ON DELETE CASCADE     | Requesting contractor    |
| owner_id     | UUID          | FK → users(id), ON DELETE CASCADE     | Equipment owner          |
| start_date   | DATE          | NOT NULL                              | Rental start date        |
| end_date     | DATE          | NOT NULL                              | Rental end date          |
| message      | TEXT          | DEFAULT ''                            | Contractor's note        |
| status       | ENUM          | NOT NULL, DEFAULT 'pending'           | Booking status           |
| total_price  | DECIMAL(12,2) | NOT NULL, CHECK >= 0                  | Calculated total in ETB  |
| created_at   | TIMESTAMP     | DEFAULT NOW()                         | Request timestamp        |
| updated_at   | TIMESTAMP     | DEFAULT NOW()                         | Last update timestamp    |

**Statuses:** pending, accepted, rejected, completed

**Constraints:** `CHECK (end_date > start_date)`

**Indexes:** machinery_id, contractor_id, owner_id, status, (start_date, end_date)

---

## Seed Data
An admin user is seeded during migration:
- **Email:** admin@medarent.com
- **Password:** Admin@123456
- **Role:** admin
