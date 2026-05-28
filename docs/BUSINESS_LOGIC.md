# MedaRent - Business Logic Documentation

## 1. Booking Workflow

### State Machine
```
                    ┌──────────┐
   Contractor       │          │
   submits    ────→ │ PENDING  │
                    │          │
                    └────┬─────┘
                         │
              ┌──────────┴──────────┐
              │                     │
        Owner accepts         Owner rejects
              │                     │
              ▼                     ▼
        ┌──────────┐         ┌──────────┐
        │ ACCEPTED │         │ REJECTED │ (terminal)
        └────┬─────┘         └──────────┘
             │
       Owner completes
             │
             ▼
        ┌──────────┐
        │COMPLETED │ (terminal)
        └──────────┘
```

### Rules
1. Only **contractors** can create booking requests
2. A contractor **cannot** book their own machinery
3. **Start date** must be in the future
4. **End date** must be after start date
5. Date overlap checking prevents double bookings
6. Only the **machinery owner** can accept/reject/complete bookings
7. Rejected and completed bookings cannot be updated
8. Only accepted bookings can be marked as completed

### Price Calculation
```
total_price = number_of_days × daily_rental_price
number_of_days = ceil((end_date - start_date) / (24 * 60 * 60 * 1000))
```

---

## 2. User Permissions (RBAC)

| Action | Contractor | Owner | Admin |
|--------|-----------|-------|-------|
| Browse machinery | Yes | Yes | Yes |
| View machinery details | Yes | Yes | Yes |
| Create listing | No | Yes | No |
| Edit/delete own listing | No | Yes | No |
| Upload images | No | Yes | No |
| Submit booking | Yes | No | No |
| View own bookings | Yes | Yes | No |
| Accept/reject bookings | No | Yes | No |
| View all users | No | No | Yes |
| Activate/deactivate users | No | No | Yes |
| View all machinery | No | No | Yes |
| Delete any listing | No | No | Yes |
| View all bookings | No | No | Yes |

---

## 3. Listing Moderation

### Owner Actions
- Create listings with title, category, city, price, description
- Upload up to 5 images (JPEG, PNG, WebP, max 5MB each)
- Toggle availability status (available/unavailable)
- Edit listing details
- Delete listings

### Admin Actions
- View all listings across all owners
- Remove inappropriate or policy-violating listings
- View owner information for each listing

---

## 4. User Management

### Registration
- Users self-register as either **contractor** or **owner**
- Admin accounts are created via database seed only
- Email uniqueness is enforced
- Passwords must be at least 8 characters
- Passwords are hashed with bcrypt (12 salt rounds)

### Account Status
- Admins can **deactivate** user accounts
- Deactivated users cannot log in
- Deactivated users' listings remain visible but cannot be booked

---

## 5. Search & Discovery

### Search Algorithm
- Full-text search uses `ILIKE` for title and description matching
- City filtering uses `ILIKE` for partial matching
- Category filtering uses exact enum matching
- Price range filtering supports min/max
- Only **available** machinery appears in search results

### Pagination
- Default: 12 items per page (marketplace), 20 items per page (admin)
- Maximum: 50 items per page
- Response includes total count and total pages

---

## 6. File Upload

### Constraints
- Allowed formats: JPEG, PNG, WebP
- Maximum file size: 5MB per image
- Maximum files per upload: 5
- First uploaded image is automatically set as primary
- Images stored locally in `uploads/` directory
- Filenames are UUID-based to prevent conflicts

### Storage Abstraction
The upload system uses multer with configurable storage. The architecture supports swapping to cloud storage (Cloudinary, S3) by:
1. Replacing the multer storage configuration
2. Updating the image URL format in the model layer
