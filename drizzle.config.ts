import { defineConfig } from 'drizzle-kit';
import { env } from './src/common/config/env.validator';

export default defineConfig({
  schema: './src/database/schema/*.schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials: {
    url: env.DATABASE_URL || './data/bot.db',
  },
});
