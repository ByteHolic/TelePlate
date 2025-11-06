import { Module } from '@core/decorators';
import { LoggerService } from './logger.service';
import { LOGGER } from './constants';
import { ConfigModule } from '@common/config/config.module';

@Module({
  imports: [ConfigModule],
  providers: [
    LoggerService,
    { provide: LOGGER, useClass: LoggerService }
  ],
  exports: [LoggerService, LOGGER]
})
export class LoggerModule {}
