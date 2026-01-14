import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';
import { properties } from './schema';

// Create the SQLite database
const sqlite = new Database('./property.db');

// Create the database instance
export const db = drizzle(sqlite, { schema });

// Test the connection
export async function testConnection() {
  try {
    // Test with a simple select
    await db.select().from(properties).limit(1);
    console.log('✅ Database connection successful');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}