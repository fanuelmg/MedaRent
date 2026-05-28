CREATE TABLE IF NOT EXISTS machinery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  machinery_id UUID NOT NULL REFERENCES machinery(id) ON DELETE CASCADE,
  image_url VARCHAR(500) NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_machinery_images_machinery ON machinery_images(machinery_id);
