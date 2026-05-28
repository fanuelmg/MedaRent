import { db } from '../config/database';
import { Booking, BookingStatus } from '../types';

export const bookingModel = {
  async create(data: {
    machinery_id: string;
    contractor_id: string;
    owner_id: string;
    start_date: string;
    end_date: string;
    message?: string;
    total_price: number;
  }): Promise<Booking> {
    const result = await db.query(
      `INSERT INTO bookings (machinery_id, contractor_id, owner_id, start_date, end_date, message, total_price)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [data.machinery_id, data.contractor_id, data.owner_id, data.start_date, data.end_date, data.message || '', data.total_price]
    );
    return result.rows[0];
  },

  async findById(id: string): Promise<Booking | null> {
    const result = await db.query('SELECT * FROM bookings WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  async findByIdWithDetails(id: string): Promise<(Booking & { machinery_title: string; contractor_name: string; owner_name: string }) | null> {
    const result = await db.query(
      `SELECT b.*, m.title as machinery_title,
              uc.full_name as contractor_name,
              uo.full_name as owner_name
       FROM bookings b
       JOIN machinery m ON b.machinery_id = m.id
       JOIN users uc ON b.contractor_id = uc.id
       JOIN users uo ON b.owner_id = uo.id
       WHERE b.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  },

  async findByContractor(contractorId: string, page: number = 1, limit: number = 20): Promise<{ bookings: Booking[]; total: number }> {
    const offset = (page - 1) * limit;
    const [bookingsResult, countResult] = await Promise.all([
      db.query(
        `SELECT b.*, m.title as machinery_title, m.category,
                uo.full_name as owner_name
         FROM bookings b
         JOIN machinery m ON b.machinery_id = m.id
         JOIN users uo ON b.owner_id = uo.id
         WHERE b.contractor_id = $1
         ORDER BY b.created_at DESC LIMIT $2 OFFSET $3`,
        [contractorId, limit, offset]
      ),
      db.query('SELECT COUNT(*) FROM bookings WHERE contractor_id = $1', [contractorId]),
    ]);
    return {
      bookings: bookingsResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },

  async findByOwner(ownerId: string, page: number = 1, limit: number = 20): Promise<{ bookings: Booking[]; total: number }> {
    const offset = (page - 1) * limit;
    const [bookingsResult, countResult] = await Promise.all([
      db.query(
        `SELECT b.*, m.title as machinery_title, m.category,
                uc.full_name as contractor_name, uc.phone_number as contractor_phone
         FROM bookings b
         JOIN machinery m ON b.machinery_id = m.id
         JOIN users uc ON b.contractor_id = uc.id
         WHERE b.owner_id = $1
         ORDER BY b.created_at DESC LIMIT $2 OFFSET $3`,
        [ownerId, limit, offset]
      ),
      db.query('SELECT COUNT(*) FROM bookings WHERE owner_id = $1', [ownerId]),
    ]);
    return {
      bookings: bookingsResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },

  async updateStatus(id: string, status: BookingStatus): Promise<Booking | null> {
    const result = await db.query(
      'UPDATE bookings SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0] || null;
  },

  async findAll(page: number = 1, limit: number = 20): Promise<{ bookings: Booking[]; total: number }> {
    const offset = (page - 1) * limit;
    const [bookingsResult, countResult] = await Promise.all([
      db.query(
        `SELECT b.*, m.title as machinery_title,
                uc.full_name as contractor_name,
                uo.full_name as owner_name
         FROM bookings b
         JOIN machinery m ON b.machinery_id = m.id
         JOIN users uc ON b.contractor_id = uc.id
         JOIN users uo ON b.owner_id = uo.id
         ORDER BY b.created_at DESC LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      db.query('SELECT COUNT(*) FROM bookings'),
    ]);
    return {
      bookings: bookingsResult.rows,
      total: parseInt(countResult.rows[0].count, 10),
    };
  },

  async countByStatus(): Promise<{ status: BookingStatus; count: number }[]> {
    const result = await db.query(
      'SELECT status, COUNT(*) as count FROM bookings GROUP BY status'
    );
    return result.rows;
  },

  async countAll(): Promise<number> {
    const result = await db.query('SELECT COUNT(*) FROM bookings');
    return parseInt(result.rows[0].count, 10);
  },

  async hasOverlap(machineryId: string, startDate: string, endDate: string, excludeId?: string): Promise<boolean> {
    let query = `SELECT COUNT(*) FROM bookings
      WHERE machinery_id = $1
      AND status IN ('pending', 'accepted')
      AND start_date <= $3
      AND end_date >= $2`;
    const params: unknown[] = [machineryId, startDate, endDate];

    if (excludeId) {
      query += ' AND id != $4';
      params.push(excludeId);
    }

    const result = await db.query(query, params);
    return parseInt(result.rows[0].count, 10) > 0;
  },
};
