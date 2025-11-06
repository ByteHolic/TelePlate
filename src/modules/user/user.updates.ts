import { Inject } from '@core/decorators';
import { OnCommand, OnText, OnPhoto } from '@core/decorators';
import { TELEGRAM_CLIENT } from '@core/module-loader';
import { UserService } from './user.service';
import { LOGGER } from '@common/logger/constants';
import type { ILogger } from '@common/logger/logger.interface';
import type { TelegramClient, Message } from '@mtcute/bun';

export class UserUpdates {
  constructor(
    @Inject(UserService) private readonly userService: UserService,
    @Inject(LOGGER) private readonly logger: ILogger,
    @Inject(TELEGRAM_CLIENT) private readonly client: TelegramClient
  ) {}

  @OnCommand('start')
  async handleStart(msg: Message) {
    const userId = msg.sender.id;
    
    try {
      const exists = await this.userService.userExists(userId);
      
      if (exists) {
        await this.client.sendText(msg.chat.id, 'Welcome back!');
        return;
      }

      await this.userService.saveUser(userId, {
        username: msg.sender.username,
        firstName: msg.sender.firstName,
        lastName: msg.sender.lastName,
        languageCode: msg.sender.languageCode,
      });
      
      this.logger.log(`User ${userId} started bot`);
      await this.client.sendText(msg.chat.id, 'Welcome! Registered successfully.');
    } catch (error) {
      this.logger.error(`Failed to register user ${userId}`, error instanceof Error ? error.stack : undefined);
      await this.client.sendText(msg.chat.id, 'Registration failed.');
    }
  }

  @OnCommand(['help', 'commands'])
  async handleHelp(msg: Message) {
    await this.client.sendText(msg.chat.id, `
Available commands:
/start - Register
/help - Show help
/profile - View profile
/delete - Delete account
    `.trim());
  }

  @OnCommand('profile')
  async handleProfile(msg: Message) {
    const userId = msg.sender.id;
    const user = await this.userService.getUser(userId);
    
    if (!user) {
      await this.client.sendText(msg.chat.id, 'Please use /start first.');
      return;
    }

    await this.client.sendText(msg.chat.id, `
👤 Profile:
Username: ${user.username || 'N/A'}
Name: ${user.firstName} ${user.lastName || ''}
Joined: ${new Date(user.createdAt).toLocaleDateString()}
    `.trim());
  }

  @OnCommand('delete')
  async handleDelete(msg: Message) {
    const userId = msg.sender.id;
    await this.userService.deleteUser(userId);
    this.logger.log(`User ${userId} deleted`);
    await this.client.sendText(msg.chat.id, 'Account deleted.');
  }

  @OnText(/hello|hi/i)
  async handleGreeting(msg: Message) {
    await this.client.sendText(msg.chat.id, 'Hello!');
  }

  @OnPhoto()
  async handlePhoto(msg: Message) {
    await this.client.sendText(msg.chat.id, 'Nice photo! 📸');
  }
}
