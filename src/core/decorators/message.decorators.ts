import { METADATA_KEYS } from '@core/di/metadata';
import type { Message } from '@mtcute/core';

function createMessageDecorator(filter: (msg: Message) => boolean, type: string): MethodDecorator {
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

export function OnCommand(command: string | string[]): MethodDecorator {
  const commands = Array.isArray(command) ? command : [command];
  return createMessageDecorator(
    (msg: Message) => {
      const text = msg.text;
      if (!text) return false;
      return commands.some(cmd => text.startsWith(`/${cmd}`));
    },
    `command:${commands.join(',')}`
  );
}

export function OnText(pattern?: string | RegExp): MethodDecorator {
  return createMessageDecorator(
    (msg: Message) => {
      const text = msg.text;
      if (!text) return false;
      if (!pattern) return true;
      if (typeof pattern === 'string') return text.includes(pattern);
      return pattern.test(text);
    },
    'text'
  );
}

export function OnPhoto(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'photo', 'photo');
}

export function OnVideo(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'video', 'video');
}

export function OnAudio(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'audio', 'audio');
}

export function OnVoice(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'voice', 'voice');
}

export function OnDocument(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'document', 'document');
}

export function OnSticker(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'sticker', 'sticker');
}

export function OnContact(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'contact', 'contact');
}

export function OnLocation(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'location', 'location');
}

export function OnVenue(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'venue', 'venue');
}

export function OnPoll(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'poll', 'poll');
}

export function OnDice(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'dice', 'dice');
}

export function OnGame(): MethodDecorator {
  return createMessageDecorator((msg: Message) => msg.media?.type === 'game', 'game');
}
