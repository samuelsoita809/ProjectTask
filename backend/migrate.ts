import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './src/models/schema';

// Create the SQLite database
const sqlite = new Database('./property.db');

// Create the database instance
const db = drizzle(sqlite, { schema });

async function runMigrations() {
  try {
    console.log('🗄️  Running database migrations...');

    // Create the table using raw SQL
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS properties (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        image TEXT NOT NULL,
        price INTEGER NOT NULL,
        status TEXT NOT NULL DEFAULT 'available',
        description TEXT,
        location TEXT
      )
    `);

    console.log('✅ Migrations completed successfully');

    // Insert some sample data
    console.log('🌱 Seeding sample data...');

    const insert = sqlite.prepare(`
      INSERT OR IGNORE INTO properties (id, title, image, price, status, description, location)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const sampleData = [
      [1, 'Modern Downtown Apartment', 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=400', 250000, 'available', 'Beautiful modern apartment in the heart of downtown', 'Downtown'],
      [2, 'Cozy Suburban House', 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400', 350000, 'sold', 'Perfect family home with backyard and garage', 'Suburbs'],
      [3, 'Luxury Penthouse', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400', 750000, 'pending', 'Stunning penthouse with city views', 'Downtown']
    ];

    for (const data of sampleData) {
      insert.run(data);
    }

    console.log('✅ Sample data seeded successfully');

  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    sqlite.close();
  }
}

runMigrations();