import { Inject, OnChatMemberUpdate } from '@core/decorators';
import { OnCommand, OnNewChatMembers, OnLeftChatMember, OnPinnedMessage } from '@core/decorators';
import { TELEGRAM_CLIENT } from '@core/module-loader';
import { ChatService } from './chat.service';
import { UserService } from '@modules/user/user.service';
import { LOGGER } from '@common/logger/constants';
import type { ILogger } from '@common/logger/logger.interface';
import type { TelegramClient, Message, ChatMemberUpdate } from '@mtcute/bun';

export class ChatUpdates {
  constructor(
    @Inject(ChatService) private readonly chatService: ChatService,
    @Inject(UserService) private readonly userService: UserService,
    @Inject(LOGGER) private readonly logger: ILogger,
    @Inject(TELEGRAM_CLIENT) private readonly client: TelegramClient
  ) {}

  @OnCommand('chatinfo')
  async handleChatInfo(msg: Message) {
    const chatId = msg.chat.id;
    const chat = await this.chatService.getChat(chatId);
    
    if (!chat) {
      await this.client.sendText(msg.chat.id, 'No information available for this chat.');
      return;
    }

    await this.client.sendText(msg.chat.id, `
📊 Chat Info:
Title: ${chat.title}
Type: ${chat.type}
Created: ${new Date(chat.createdAt).toLocaleDateString()}
    `.trim());
  }

  @OnCommand('chatlist')
  async handleChatList(msg: Message) {
    const chats = await this.chatService.getAllChats();
    
    if (chats.length === 0) {
      await this.client.sendText(msg.chat.id, 'No chats saved yet.');
      return;
    }

    const chatList = chats.map((chat, index) => 
      `${index + 1}. ${chat.title} (${chat.type})`
    ).join('\n');

    await this.client.sendText(msg.chat.id, `
📋 Saved Chats:
${chatList}
    `.trim());
  }

  @OnNewChatMembers()
  async handleNewMembers(msg: Message) {
    const msgAny = msg as any;
    const chatId = msg.chat.id;
    
    if (!msgAny.newChatMembers?.length) return;
    
    // Save chat info
    const chatExists = await this.chatService.chatExists(chatId);
    if (!chatExists) {
      await this.chatService.saveChat(chatId, {
        title: msg.chat.title || 'Unknown',
        type: msg.chat.type,
      });
    }
    
    // Save new members
    for (const member of msgAny.newChatMembers) {
      const userExists = await this.userService.userExists(member.id);
      if (!userExists) {
        await this.userService.saveUser(member.id, {
          username: member.username,
          firstName: member.firstName,
          lastName: member.lastName,
        });
      }
      
      this.logger.log(`New member ${member.id} joined chat ${chatId}`);
    }
    
    const memberNames = msgAny.newChatMembers
      .map((m: any) => m.firstName)
      .join(', ');
    
    await this.client.sendText(msg.chat.id, `Welcome ${memberNames}! 👋`);
  }

  @OnLeftChatMember()
  async handleLeftMember(msg: Message) {
    const msgAny = msg as any;
    
    if (!msgAny.leftChatMember) return;
    
    const member = msgAny.leftChatMember;
    const chatId = msg.chat.id;
    
    this.logger.log(`Member ${member.id} left chat ${chatId}`);
    await this.client.sendText(msg.chat.id, `Goodbye ${member.firstName}! 👋`);
  }

  @OnPinnedMessage()
  async handlePinnedMessage(msg: Message) {
    const msgAny = msg as any;
    
    if (!msgAny.pinnedMessage) return;
    
    this.logger.log(`Message pinned in chat ${msg.chat.id}`);
    await this.client.sendText(msg.chat.id, '📌 A message has been pinned!');
  }

  @OnChatMemberUpdate()
  async handleChatMemberUpdate(update: ChatMemberUpdate) {
    const chatId = update.chat.id;
    const userId = update.user.id;
    const oldStatus = update.oldMember?.status;
    const newStatus = update.newMember.status;
    
    this.logger.log(`Chat member update: User ${userId} in chat ${chatId}: ${oldStatus} -> ${newStatus}`);
    
    // Handle admin changes, bans, etc.
    if (newStatus === 'administrator') {
      await this.client.sendText(chatId, `🎉 ${update.user.firstName} is now an administrator!`);
    } else if (newStatus === 'kicked') {
      await this.client.sendText(chatId, `❌ ${update.user.firstName} has been removed.`);
    } else if (newStatus === 'left') {
      await this.client.sendText(chatId, `👋 ${update.user.firstName} left the chat.`);
    } else if (newStatus === 'member' && oldStatus === 'restricted') {
      await this.client.sendText(chatId, `✅ ${update.user.firstName} restrictions removed.`);
    }
  }
}
