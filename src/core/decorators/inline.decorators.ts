import { METADATA_KEYS } from '@core/di/metadata';
import type { InlineQuery, ChosenInlineResult } from '@mtcute/core';

export function OnInline(pattern?: string | RegExp): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName: 'onInlineQuery',
      filter: (query: InlineQuery) => {
        if (!pattern) return true;
        const queryText = query.query;
        if (typeof pattern === 'string') return queryText.includes(pattern);
        return pattern.test(queryText);
      },
      handler: descriptor.value,
      type: 'inline_query'
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}

export function OnChosenInline(pattern?: string | RegExp): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName: 'onChosenInlineResult',
      filter: (result: ChosenInlineResult) => {
        if (!pattern) return true;
        const query = result.query;
        if (typeof pattern === 'string') return query.includes(pattern);
        return pattern.test(query);
      },
      handler: descriptor.value,
      type: 'chosen_inline_result'
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}
