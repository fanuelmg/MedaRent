import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userModel } from '../models/user.model';
import { env } from '../config/env';
import { JwtPayload, UserRole } from '../types';
import { AppError } from '../middleware/errorHandler';

export const authService = {
  async register(data: {
    full_name: string;
    phone_number: string;
    email: string;
    password: string;
    role: UserRole;
  }) {
    const existingUser = await userModel.findByEmail(data.email);
    if (existingUser) {
      throw new AppError('Email already registered.', 409);
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(data.password, salt);

    const user = await userModel.create({
      ...data,
      password: hashedPassword,
    });

    const token = this.generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        full_name: user.full_name,
        phone_number: user.phone_number,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      },
      token,
    };
  },

  async login(email: string, password: string) {
    const user = await userModel.findByEmail(email);
    if (!user) {
      throw new AppError('Invalid email or password.', 401);
    }

    if (!user.is_active) {
      throw new AppError('Account is deactivated. Contact admin.', 403);
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new AppError('Invalid email or password.', 401);
    }

    const token = this.generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        full_name: user.full_name,
        phone_number: user.phone_number,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      },
      token,
    };
  },

  generateToken(payload: JwtPayload): string {
    return jwt.sign(payload, env.jwt.secret, {
      expiresIn: env.jwt.expiresIn,
    } as jwt.SignOptions);
  },

  async getProfile(userId: string) {
    const user = await userModel.findById(userId);
    if (!user) {
      throw new AppError('User not found.', 404);
    }

    return {
      id: user.id,
      full_name: user.full_name,
      phone_number: user.phone_number,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
    };
  },
};
