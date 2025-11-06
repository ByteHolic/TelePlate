import 'reflect-metadata';
import { TelegramClient } from '@mtcute/bun';
import { DIContainer } from '@core/di/container';
import { METADATA_KEYS } from '@core/di/metadata';

export const TELEGRAM_CLIENT = Symbol('TELEGRAM_CLIENT');

export class ModuleLoader {
  private client: TelegramClient;
  private handlers = new Map<string, Array<{ handler: any; filter?: any }>>();
  private loadedModules = new Set<any>();

  constructor(client: TelegramClient) {
    this.client = client;
    DIContainer.register(TELEGRAM_CLIENT, { useValue: client });
  }

  async loadModule(moduleClass: any): Promise<void> {
    if (this.loadedModules.has(moduleClass)) return;
    this.loadedModules.add(moduleClass);

    const metadata = Reflect.getMetadata(METADATA_KEYS.MODULE, moduleClass);
    if (!metadata) {
      throw new Error(`${moduleClass.name} is not decorated with @Module()`);
    }

    if (metadata.imports) {
      for (const importedModule of metadata.imports) {
        await this.loadModule(importedModule);
      }
    }

    if (metadata.providers) {
      for (const provider of metadata.providers) {
        if (typeof provider === 'object' && provider.provide) {
          DIContainer.register(provider.provide, provider);
        } else {
          if (!DIContainer.has(provider)) {
            DIContainer.register(provider, provider);
          }
        }
      }
    }

    if (metadata.updates) {
      for (const updateClass of metadata.updates) {
        if (!DIContainer.has(updateClass)) {
          DIContainer.register(updateClass, updateClass);
        }
        this.registerUpdateHandlers(updateClass);
      }
    }
  }

  private registerUpdateHandlers(updateClass: any): void {
    const instance = DIContainer.resolve(updateClass);
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, updateClass) || [];

    for (const { eventName, handler, filter } of handlers) {
      if (!this.handlers.has(eventName)) {
        this.handlers.set(eventName, []);
      }
      this.handlers.get(eventName)!.push({
        handler: handler.bind(instance),
        filter
      });
    }
  }

  attachHandlers(): void {
    for (const [eventName, handlerList] of this.handlers.entries()) {
      const emitter = (this.client as any)[eventName];
      if (emitter && emitter.add) {
        emitter.add(async (data: any) => {
          for (const { handler, filter } of handlerList) {
            try {
              if (!filter || filter(data)) {
                await handler(data);
              }
            } catch (error) {
              console.error(`Error in ${eventName}:`, error);
            }
          }
        });
      }
    }
  }

  getClient(): TelegramClient {
    return this.client;
  }
}
