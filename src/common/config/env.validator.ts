import { envSchema, type Env } from './env.schema';

export function validateEnv(): Env {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(`Invalid env:\n${JSON.stringify(result.error.format(), null, 2)}`);
  }
  return result.data;
}

export const env = validateEnv();
