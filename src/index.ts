import 'reflect-metadata';
import { TelegramClient } from '@mtcute/bun';
import { ModuleLoader } from '@core/module-loader';
import { BotModule } from './bot.module';
import { env } from '@common/config/env.validator';

async function bootstrap() {
  try {
    console.log('🚀 Starting bot...');
    console.log(`📝 Environment: ${env.NODE_ENV}`);

    const client = new TelegramClient({
      apiId: env.API_ID,
      apiHash: env.API_HASH,
      storage: env.SESSION_NAME
    });

    const loader = new ModuleLoader(client);
    await loader.loadModule(BotModule);
    loader.attachHandlers();

    await client.start({ botToken: env.BOT_TOKEN });
    
    console.log('✅ Bot started successfully!');
  } catch (error) {
    console.error('❌ Failed to start bot:', error);
    process.exit(1);
  }
}

bootstrap();
