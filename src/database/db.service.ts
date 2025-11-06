import { Injectable, Inject } from '@core/decorators';
import { drizzle } from 'drizzle-orm/bun-sqlite';
import { Database } from 'bun:sqlite';
import { LOGGER } from '@common/logger/constants';
import { ENV_SERVICE } from '@common/config/constants';
import type { ILogger } from '@common/logger/logger.interface';
import type { EnvService } from '@common/config/env.service';
import * as userSchema from './schema/users.schema';
import * as chatSchema from './schema/chats.schema';

@Injectable()
export class DbService {
  public readonly db;
  public readonly schema = { ...userSchema, ...chatSchema };

  constructor(
    @Inject(LOGGER) private readonly logger: ILogger,
    @Inject(ENV_SERVICE) private readonly envService: EnvService
  ) {
    const dbPath = this.envService.databaseUrl;
    const sqlite = new Database(dbPath);
    this.db = drizzle(sqlite, { schema: this.schema });
    this.logger.log(`Database connected: ${dbPath}`);
  }
}
