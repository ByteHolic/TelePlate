import { Injectable, Inject } from '@core/decorators';
import { ENV_SERVICE } from '@common/config/constants';
import type { EnvService } from '@common/config/env.service';
import type { ILogger } from './logger.interface';

@Injectable()
export class LoggerService implements ILogger {
  private logLevel: string;

  constructor(@Inject(ENV_SERVICE) private readonly envService: EnvService) {
    this.logLevel = this.envService.logLevel;
  }

  private shouldLog(level: string): boolean {
    const levels = ['error', 'warn', 'info', 'debug'];
    return levels.indexOf(level) <= levels.indexOf(this.logLevel);
  }

  log(message: string): void {
    if (this.shouldLog('info')) {
      console.log(`[LOG] ${new Date().toISOString()} - ${message}`);
    }
  }

  error(message: string, trace?: string): void {
    if (this.shouldLog('error')) {
      console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
      if (trace) console.error(trace);
    }
  }

  warn(message: string): void {
    if (this.shouldLog('warn')) {
      console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
    }
  }

  debug(message: string): void {
    if (this.shouldLog('debug')) {
      console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`);
    }
  }
}
