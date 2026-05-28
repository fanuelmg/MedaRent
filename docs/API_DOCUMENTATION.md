# MedaRent - API Documentation

**Base URL:** `http://localhost:5000/api`

All responses follow the format:
```json
{
  "success": true,
  "message": "Description",
  "data": {},
  "pagination": { "page": 1, "limit": 20, "total": 100, "totalPages": 5 }
}
```

---

## Authentication

### POST `/auth/register`
Register a new user.

**Body:**
```json
{
  "full_name": "Abebe Kebede",
  "phone_number": "+251911234567",
  "email": "abebe@example.com",
  "password": "securePass123",
  "role": "contractor"
}
```
**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful.",
  "data": {
    "user": { "id": "uuid", "full_name": "Abebe Kebede", "email": "abebe@example.com", "role": "contractor" },
    "token": "jwt-token"
  }
}
```

### POST `/auth/login`
**Body:**
```json
{ "email": "abebe@example.com", "password": "securePass123" }
```
**Response (200):** Same format as register.

### GET `/auth/profile`
Get current user profile. **Requires:** Bearer token.

---

## Machinery

### GET `/machinery/search`
Public. Search and filter machinery.

**Query Params:** `search`, `category`, `city`, `min_price`, `max_price`, `page`, `limit`

**Example:** `GET /machinery/search?category=excavator&city=Addis+Ababa&page=1&limit=12`

### GET `/machinery/:id`
Public. Get full machinery details with images and owner info.

### POST `/machinery`
Create listing. **Requires:** Owner role.

**Body:**
```json
{
  "title": "CAT 320 Excavator",
  "category": "excavator",
  "city": "Addis Ababa",
  "daily_rental_price": 15000,
  "description": "Well-maintained CAT 320 excavator, 2019 model..."
}
```

### GET `/machinery/owner/my-listings`
Get owner's listings. **Requires:** Owner role.

### PUT `/machinery/:id`
Update listing. **Requires:** Owner role (own listing only).

### DELETE `/machinery/:id`
Delete listing. **Requires:** Owner role (own listing only).

### POST `/machinery/:id/images`
Upload images (multipart/form-data, field: `images`, max 5). **Requires:** Owner role.

### DELETE `/machinery/:id/images/:imageId`
Delete an image. **Requires:** Owner role.

---

## Bookings

### POST `/bookings`
Create booking request. **Requires:** Contractor role.

**Body:**
```json
{
  "machinery_id": "uuid",
  "start_date": "2025-02-01",
  "end_date": "2025-02-15",
  "message": "Need this for a road construction project."
}
```

### GET `/bookings/my-bookings`
Get contractor's bookings. **Requires:** Contractor role.

### GET `/bookings/owner/requests`
Get owner's received booking requests. **Requires:** Owner role.

### GET `/bookings/:id`
Get booking details. **Requires:** Contractor or Owner (participant only).

### PATCH `/bookings/:id/status`
Update booking status. **Requires:** Owner role.

**Body:**
```json
{ "status": "accepted" }
```
Valid transitions: pending → accepted/rejected, accepted → completed.

---

## Admin

All admin routes require **Admin role**.

### GET `/admin/dashboard`
Platform statistics (user counts, machinery counts, booking breakdown).

### GET `/admin/users`
List all users with pagination.

### PATCH `/admin/users/:id/toggle-status`
Activate/deactivate a user.

### GET `/admin/machinery`
List all machinery with owner names.

### DELETE `/admin/machinery/:id`
Remove a listing.

### GET `/admin/bookings`
List all bookings with details.

---

## Health Check

### GET `/health`
```json
{ "success": true, "message": "MedaRent API is running.", "timestamp": "2025-01-01T00:00:00.000Z" }
```

---

## Error Responses
- **400** — Validation error
- **401** — Authentication required / invalid token
- **403** — Insufficient permissions
- **404** — Resource not found
- **409** — Conflict (duplicate email, date overlap)
- **429** — Rate limit exceeded
- **500** — Internal server error
