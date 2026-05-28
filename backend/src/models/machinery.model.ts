import { db } from '../config/database';
import { Machinery, MachineryImage, MachinerySearchQuery } from '../types';

export const machineryModel = {
  async create(data: {
    owner_id: string;
    title: string;
    category: string;
    city: string;
    daily_rental_price: number;
    description: string;
  }): Promise<Machinery> {
    const result = await db.query(
      `INSERT INTO machinery (owner_id, title, category, city, daily_rental_price, description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [data.owner_id, data.title, data.category, data.city, data.daily_rental_price, data.description]
    );
    return result.rows[0];
  },

  async findById(id: string): Promise<Machinery | null> {
    const result = await db.query('SELECT * FROM machinery WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  async findByIdWithOwner(id: string): Promise<(Machinery & { owner_name: string; owner_phone: string; owner_email: string }) | null> {
    const result = await db.query(
      `SELECT m.*, u.full_name as owner_name, u.phone_number as owner_phone, u.email as owner_email
       FROM machinery m
       JOIN users u ON m.owner_id = u.id
       WHERE m.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  },

  async findByOwner(ownerId: string, page: number = 1, limit: number = 20): Promise<{ machinery: Machinery[]; total: number }> {
    const offset = (page - 1) * limit;
    const [machineryResult, countResult] = await Promise.all([
      db.query(
        'SELECT * FROM machinery WHERE owner_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
        [ownerId, limit, offset]
      ),
      db.query('SELECT COUNT(*) FROM machinery WHERE owner_id = $1', [ownerId]),
    ]);
    return {
      machinery: machineryResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },

  async search(query: MachinerySearchQuery): Promise<{ machinery: Machinery[]; total: number }> {
    const page = query.page || 1;
    const limit = query.limit || 12;
    const offset = (page - 1) * limit;

    const conditions: string[] = ['m.availability_status = true'];
    const params: unknown[] = [];
    let paramIndex = 1;

    if (query.search) {
      conditions.push(`(m.title ILIKE $${paramIndex} OR m.description ILIKE $${paramIndex})`);
      params.push(`%${query.search}%`);
      paramIndex++;
    }

    if (query.category) {
      conditions.push(`m.category = $${paramIndex}`);
      params.push(query.category);
      paramIndex++;
    }

    if (query.city) {
      conditions.push(`m.city ILIKE $${paramIndex}`);
      params.push(`%${query.city}%`);
      paramIndex++;
    }

    if (query.min_price !== undefined) {
      conditions.push(`m.daily_rental_price >= $${paramIndex}`);
      params.push(query.min_price);
      paramIndex++;
    }

    if (query.max_price !== undefined) {
      conditions.push(`m.daily_rental_price <= $${paramIndex}`);
      params.push(query.max_price);
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [machineryResult, countResult] = await Promise.all([
      db.query(
        `SELECT m.*, u.full_name as owner_name,
         (SELECT image_url FROM machinery_images WHERE machinery_id = m.id AND is_primary = true LIMIT 1) as primary_image
         FROM machinery m
         JOIN users u ON m.owner_id = u.id
         ${whereClause}
         ORDER BY m.created_at DESC
         LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
        [...params, limit, offset]
      ),
      db.query(
        `SELECT COUNT(*) FROM machinery m ${whereClause}`,
        params
      ),
    ]);

    return {
      machinery: machineryResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },

  async update(id: string, data: Partial<Omit<Machinery, 'id' | 'owner_id' | 'created_at' | 'updated_at'>>): Promise<Machinery | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    const allowedFields = ['title', 'category', 'city', 'daily_rental_price', 'description', 'availability_status'];

    for (const [key, value] of Object.entries(data)) {
      if (allowedFields.includes(key) && value !== undefined) {
        fields.push(`${key} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }

    if (fields.length === 0) return this.findById(id);

    fields.push('updated_at = NOW()');
    values.push(id);

    const result = await db.query(
      `UPDATE machinery SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  async delete(id: string): Promise<boolean> {
    const result = await db.query('DELETE FROM machinery WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  },

  async addImage(machineryId: string, imageUrl: string, isPrimary: boolean = false): Promise<MachineryImage> {
    const result = await db.query(
      'INSERT INTO machinery_images (machinery_id, image_url, is_primary) VALUES ($1, $2, $3) RETURNING *',
      [machineryId, imageUrl, isPrimary]
    );
    return result.rows[0];
  },

  async getImages(machineryId: string): Promise<MachineryImage[]> {
    const result = await db.query(
      'SELECT * FROM machinery_images WHERE machinery_id = $1 ORDER BY is_primary DESC, created_at ASC',
      [machineryId]
    );
    return result.rows;
  },

  async deleteImage(imageId: string): Promise<boolean> {
    const result = await db.query('DELETE FROM machinery_images WHERE id = $1', [imageId]);
    return (result.rowCount ?? 0) > 0;
  },

  async countAll(): Promise<number> {
    const result = await db.query('SELECT COUNT(*) FROM machinery');
    return parseInt(result.rows[0].count, 10);
  },

  async countByCategory(): Promise<{ category: string; count: number }[]> {
    const result = await db.query(
      'SELECT category, COUNT(*) as count FROM machinery GROUP BY category ORDER BY count DESC'
    );
    return result.rows;
  },

  async findAllAdmin(page: number = 1, limit: number = 20): Promise<{ machinery: Machinery[]; total: number }> {
    const offset = (page - 1) * limit;
    const [machineryResult, countResult] = await Promise.all([
      db.query(
        `SELECT m.*, u.full_name as owner_name
         FROM machinery m
         JOIN users u ON m.owner_id = u.id
         ORDER BY m.created_at DESC LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      db.query('SELECT COUNT(*) FROM machinery'),
    ]);
    return {
      machinery: machineryResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },
};
