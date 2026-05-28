-- Seed admin user (password: Admin@123456)
-- bcrypt hash for 'Admin@123456'
INSERT INTO users (full_name, phone_number, email, password, role)
VALUES (
  'MedaRent Admin',
  '+251911000000',
  'admin@medarent.com',
  '$2a$12$LJ3a8Z1x8YbQr5Kv5mGJxOk6Qq8FKj9vN8HrYv2CeWJjHl0IWvOy6',
  'admin'
) ON CONFLICT (email) DO NOTHING;
