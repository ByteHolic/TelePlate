import { z } from 'zod';

export const envSchema = z.object({
  API_ID: z.coerce.number().positive(),
  API_HASH: z.string().min(1),
  BOT_TOKEN: z.string().min(1),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  SESSION_NAME: z.string().default('session'),
  DATABASE_URL: z.string().default('./bot-data/bot.db'),
});

export type Env = z.infer<typeof envSchema>;
