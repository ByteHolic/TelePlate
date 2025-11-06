import { Module } from '@core/decorators';
import { UserService } from './user.service';
import { UserUpdates } from './user.updates';
import { DatabaseModule } from '@database/database.module';
import { LoggerModule } from '@common/logger/logger.module';

@Module({
  imports: [DatabaseModule, LoggerModule],
  providers: [UserService],
  updates: [UserUpdates],
  exports: [UserService]
})
export class UserModule {}
