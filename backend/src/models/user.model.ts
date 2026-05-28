import { db } from '../config/database';
import { User, UserRole } from '../types';

export const userModel = {
  async findByEmail(email: string): Promise<User | null> {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  async findById(id: string): Promise<User | null> {
    const result = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  async create(data: {
    full_name: string;
    phone_number: string;
    email: string;
    password: string;
    role: UserRole;
  }): Promise<User> {
    const result = await db.query(
      `INSERT INTO users (full_name, phone_number, email, password, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [data.full_name, data.phone_number, data.email, data.password, data.role]
    );
    return result.rows[0];
  },

  async findAll(page: number = 1, limit: number = 20): Promise<{ users: User[]; total: number }> {
    const offset = (page - 1) * limit;
    const [usersResult, countResult] = await Promise.all([
      db.query(
        'SELECT id, full_name, phone_number, email, role, is_active, created_at, updated_at FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      ),
      db.query('SELECT COUNT(*) FROM users'),
    ]);
    return {
      users: usersResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },

  async updateStatus(id: string, isActive: boolean): Promise<User | null> {
    const result = await db.query(
      'UPDATE users SET is_active = $1, updated_at = NOW() WHERE id = $2 RETURNING id, full_name, phone_number, email, role, is_active, created_at, updated_at',
      [isActive, id]
    );
    return result.rows[0] || null;
  },

  async countByRole(): Promise<{ role: UserRole; count: number }[]> {
    const result = await db.query(
      'SELECT role, COUNT(*) as count FROM users GROUP BY role'
    );
    return result.rows;
  },
};
