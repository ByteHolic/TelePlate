import { Injectable } from '@core/decorators';
import { env } from './env.validator';
import type { Env } from './env.schema';

@Injectable()
export class EnvService {
  private readonly _env: Env = env;

  get<K extends keyof Env>(key: K): Env[K] {
    return this._env[key];
  }

  get isDevelopment(): boolean {
    return this._env.NODE_ENV === 'development';
  }

  get isProduction(): boolean {
    return this._env.NODE_ENV === 'production';
  }

  get apiId(): number {
    return this._env.API_ID;
  }

  get apiHash(): string {
    return this._env.API_HASH;
  }

  get botToken(): string {
    return this._env.BOT_TOKEN;
  }

  get sessionName(): string {
    return this._env.SESSION_NAME;
  }

  get logLevel(): string {
    return this._env.LOG_LEVEL;
  }

  get databaseUrl(): string {
    return this._env.DATABASE_URL;
  }
}
