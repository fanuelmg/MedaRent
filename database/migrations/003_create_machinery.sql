DO $$ BEGIN
  CREATE TYPE machinery_category AS ENUM (
    'excavator', 'bulldozer', 'loader', 'grader',
    'crane', 'dump_truck', 'lowbed_trailer'
  );
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS machinery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  category machinery_category NOT NULL,
  city VARCHAR(100) NOT NULL,
  daily_rental_price DECIMAL(12, 2) NOT NULL CHECK (daily_rental_price >= 0),
  description TEXT NOT NULL,
  availability_status BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_machinery_owner ON machinery(owner_id);
CREATE INDEX IF NOT EXISTS idx_machinery_category ON machinery(category);
CREATE INDEX IF NOT EXISTS idx_machinery_city ON machinery(city);
CREATE INDEX IF NOT EXISTS idx_machinery_availability ON machinery(availability_status);
CREATE INDEX IF NOT EXISTS idx_machinery_price ON machinery(daily_rental_price);
