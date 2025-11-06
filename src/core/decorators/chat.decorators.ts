import { METADATA_KEYS } from '@core/di/metadata';
import type { Message } from '@mtcute/core';

function createChatDecorator(filter: (msg: Message) => boolean, type: string): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName: 'onNewMessage',
      filter,
      handler: descriptor.value,
      type
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}

export function OnNewChatMembers(): MethodDecorator {
  return createChatDecorator((msg: Message) => !!(msg as any).newChatMembers?.length, 'new_chat_members');
}

export function OnLeftChatMember(): MethodDecorator {
  return createChatDecorator((msg: Message) => !!(msg as any).leftChatMember, 'left_chat_member');
}

export function OnPinnedMessage(): MethodDecorator {
  return createChatDecorator((msg: Message) => !!(msg as any).pinnedMessage, 'pinned_message');
}
