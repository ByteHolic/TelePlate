import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const chats = sqliteTable('chats', {
  id: integer('id').primaryKey(),
  title: text('title').notNull(),
  type: text('type').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

export type Chat = typeof chats.$inferSelect;
export type NewChat = typeof chats.$inferInsert;
