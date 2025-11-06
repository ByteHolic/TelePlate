import { Module } from '@core/decorators';
import { EnvService } from './env.service';
import { ENV_SERVICE } from './constants';

@Module({
  providers: [
    EnvService,
    { provide: ENV_SERVICE, useClass: EnvService }
  ],
  exports: [EnvService, ENV_SERVICE]
})
export class ConfigModule {}
