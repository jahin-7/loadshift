import 'dotenv/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from '../generated/prisma/client.js';

// Prisma 7 talks to the database through a driver adapter. A relative SQLite
// path resolves from the backend folder, the same as the Prisma CLI.
const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? 'file:./prisma/dev.db' });

export const prisma = new PrismaClient({ adapter });
