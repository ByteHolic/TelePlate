import { Injectable, Inject } from '@core/decorators';
import { DbService } from '@database/db.service';
import { LOGGER } from '@common/logger/constants';
import type { ILogger } from '@common/logger/logger.interface';
import { users, type NewUser } from '@database/schema/users.schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class UserService {
  constructor(
    @Inject(DbService) private readonly db: DbService,
    @Inject(LOGGER) private readonly logger: ILogger
  ) {
    this.logger.log('UserService initialized');
  }

  async saveUser(userId: number, data: Omit<NewUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<void> {
    await this.db.db.insert(users).values({
      id: userId,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    this.logger.log(`User ${userId} saved`);
  }

  async getUser(userId: number) {
    const user = await this.db.db.query.users.findFirst({
      where: eq(users.id, userId),
    });
    if (user) this.logger.debug(`User ${userId} retrieved`);
    return user;
  }

  async updateUser(userId: number, data: Partial<Omit<NewUser, 'id' | 'createdAt'>>): Promise<void> {
    await this.db.db.update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, userId));
    this.logger.log(`User ${userId} updated`);
  }

  async deleteUser(userId: number): Promise<void> {
    await this.db.db.delete(users).where(eq(users.id, userId));
    this.logger.log(`User ${userId} deleted`);
  }

  async userExists(userId: number): Promise<boolean> {
    const user = await this.getUser(userId);
    return !!user;
  }
}
