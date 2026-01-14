import { mysqlTable, serial, varchar, int, text } from 'drizzle-orm/mysql-core';

export const properties = mysqlTable('properties', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  image: varchar('image', { length: 500 }).notNull(),
  price: int('price').notNull(),
  status: varchar('status', { length: 20 }).notNull().default('available'),
  description: text('description'),
  location: varchar('location', { length: 255 }),
});

export type Property = typeof properties.$inferSelect;
export type NewProperty = typeof properties.$inferInsert;