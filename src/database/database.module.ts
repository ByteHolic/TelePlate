import { Module } from '@core/decorators';
import { DbService } from './db.service';
import { ConfigModule } from '@common/config/config.module';
import { LoggerModule } from '@common/logger/logger.module';

@Module({
  imports: [ConfigModule, LoggerModule],
  providers: [DbService],
  exports: [DbService]
})
export class DatabaseModule {}
