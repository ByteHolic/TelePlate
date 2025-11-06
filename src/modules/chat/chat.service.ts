import { Injectable, Inject } from '@core/decorators';
import { DbService } from '@database/db.service';
import { LOGGER } from '@common/logger/constants';
import type { ILogger } from '@common/logger/logger.interface';
import { chats, type NewChat } from '@database/schema/chats.schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class ChatService {
  constructor(
    @Inject(DbService) private readonly db: DbService,
    @Inject(LOGGER) private readonly logger: ILogger
  ) {
    this.logger.log('ChatService initialized');
  }

  async saveChat(chatId: number, data: Omit<NewChat, 'id' | 'createdAt'>): Promise<void> {
    await this.db.db.insert(chats).values({
      id: chatId,
      ...data,
      createdAt: new Date(),
    });
    this.logger.log(`Chat ${chatId} saved`);
  }

  async getChat(chatId: number) {
    return await this.db.db.query.chats.findFirst({
      where: eq(chats.id, chatId),
    });
  }

  async updateChat(chatId: number, data: Partial<Omit<NewChat, 'id' | 'createdAt'>>): Promise<void> {
    await this.db.db.update(chats)
      .set(data)
      .where(eq(chats.id, chatId));
    this.logger.log(`Chat ${chatId} updated`);
  }

  async deleteChat(chatId: number): Promise<void> {
    await this.db.db.delete(chats).where(eq(chats.id, chatId));
    this.logger.log(`Chat ${chatId} deleted`);
  }

  async chatExists(chatId: number): Promise<boolean> {
    const chat = await this.getChat(chatId);
    return !!chat;
  }

  async getAllChats() {
    return await this.db.db.query.chats.findMany();
  }
}
