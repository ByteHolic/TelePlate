import { Module } from '@core/decorators';
import { ConfigModule } from '@common/config/config.module';
import { LoggerModule } from '@common/logger/logger.module';
import { DatabaseModule } from '@database/database.module';
import { UserModule } from '@modules/user/user.module';
import { ChatModule } from '@modules/chat/chat.module';

@Module({
  imports: [
    ConfigModule,
    LoggerModule,
    DatabaseModule,
    UserModule,
    ChatModule,
  ]
})
export class BotModule {}
