import { Module } from '@core/decorators';
import { ChatService } from './chat.service';
import { ChatUpdates } from './chat.updates';
import { DatabaseModule } from '@database/database.module';
import { UserModule } from '@modules/user/user.module';
import { LoggerModule } from '@common/logger/logger.module';

@Module({
  imports: [DatabaseModule, UserModule, LoggerModule],
  providers: [ChatService],
  updates: [ChatUpdates],
  exports: [ChatService]
})
export class ChatModule {}
