import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { Book } from '../entities/Book';
import dotenv from 'dotenv';
dotenv.config();

// PostgreSQL DataSource (TypeORM)
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'booksdb',
  synchronize: true, // ⚠️ turn off in production, use migrations instead
  logging: false,
  entities: [User, Book],
  migrations: [],
  subscribers: [],
});