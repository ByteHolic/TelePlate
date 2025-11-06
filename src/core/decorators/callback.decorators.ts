import { METADATA_KEYS } from '@core/di/metadata';
import type { CallbackQuery, InlineCallbackQuery, BusinessCallbackQuery } from '@mtcute/core';

export function OnCallback(data?: string | RegExp): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName: 'onCallbackQuery',
      filter: (query: CallbackQuery) => {
        if (!data) return true;
        const callbackData = query.data?.toString() || '';
        if (typeof data === 'string') return callbackData === data;
        return data.test(callbackData);
      },
      handler: descriptor.value,
      type: 'callback_query'
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}

export function OnInlineCallback(data?: string | RegExp): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName: 'onInlineCallbackQuery',
      filter: (query: InlineCallbackQuery) => {
        if (!data) return true;
        const callbackData = query.data?.toString() || '';
        if (typeof data === 'string') return callbackData === data;
        return data.test(callbackData);
      },
      handler: descriptor.value,
      type: 'inline_callback_query'
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}

export function OnBusinessCallback(data?: string | RegExp): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName: 'onBusinessCallbackQuery',
      filter: (query: BusinessCallbackQuery) => {
        if (!data) return true;
        const callbackData = query.data?.toString() || '';
        if (typeof data === 'string') return callbackData === data;
        return data.test(callbackData);
      },
      handler: descriptor.value,
      type: 'business_callback_query'
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}
