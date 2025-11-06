import { METADATA_KEYS } from '@core/di/metadata';

function createUpdateDecorator(eventName: string, type: string): MethodDecorator {
  return (target: any, propertyKey: string | symbol, descriptor: PropertyDescriptor) => {
    const handlers = Reflect.getMetadata(METADATA_KEYS.UPDATE_HANDLER, target.constructor) || [];
    handlers.push({
      method: propertyKey,
      eventName,
      handler: descriptor.value,
      type
    });
    Reflect.defineMetadata(METADATA_KEYS.UPDATE_HANDLER, handlers, target.constructor);
    return descriptor;
  };
}

export function OnRawUpdate(): MethodDecorator {
  return createUpdateDecorator('onRawUpdate', 'raw_update');
}

export function OnUpdate(): MethodDecorator {
  return createUpdateDecorator('onUpdate', 'update');
}

export function OnNewMessage(): MethodDecorator {
  return createUpdateDecorator('onNewMessage', 'new_message');
}

export function OnEditMessage(): MethodDecorator {
  return createUpdateDecorator('onEditMessage', 'edit_message');
}

export function OnMessageGroup(): MethodDecorator {
  return createUpdateDecorator('onMessageGroup', 'message_group');
}

export function OnDeleteMessage(): MethodDecorator {
  return createUpdateDecorator('onDeleteMessage', 'delete_message');
}

export function OnChatMemberUpdate(): MethodDecorator {
  return createUpdateDecorator('onChatMemberUpdate', 'chat_member');
}

export function OnInlineQuery(): MethodDecorator {
  return createUpdateDecorator('onInlineQuery', 'inline_query');
}

export function OnChosenInlineResult(): MethodDecorator {
  return createUpdateDecorator('onChosenInlineResult', 'chosen_inline_result');
}

export function OnCallbackQuery(): MethodDecorator {
  return createUpdateDecorator('onCallbackQuery', 'callback_query');
}

export function OnInlineCallbackQuery(): MethodDecorator {
  return createUpdateDecorator('onInlineCallbackQuery', 'inline_callback_query');
}

export function OnBusinessCallbackQuery(): MethodDecorator {
  return createUpdateDecorator('onBusinessCallbackQuery', 'business_callback_query');
}

export function OnPollUpdate(): MethodDecorator {
  return createUpdateDecorator('onPollUpdate', 'poll_update');
}

export function OnPollVote(): MethodDecorator {
  return createUpdateDecorator('onPollVote', 'poll_vote');
}

export function OnUserStatusUpdate(): MethodDecorator {
  return createUpdateDecorator('onUserStatusUpdate', 'user_status');
}

export function OnUserTyping(): MethodDecorator {
  return createUpdateDecorator('onUserTyping', 'user_typing');
}

export function OnHistoryRead(): MethodDecorator {
  return createUpdateDecorator('onHistoryRead', 'history_read');
}

export function OnBotStopped(): MethodDecorator {
  return createUpdateDecorator('onBotStopped', 'bot_stopped');
}

export function OnBotChatJoinRequest(): MethodDecorator {
  return createUpdateDecorator('onBotChatJoinRequest', 'bot_chat_join_request');
}

export function OnChatJoinRequest(): MethodDecorator {
  return createUpdateDecorator('onChatJoinRequest', 'chat_join_request');
}

export function OnPreCheckoutQuery(): MethodDecorator {
  return createUpdateDecorator('onPreCheckoutQuery', 'pre_checkout_query');
}

export function OnStoryUpdate(): MethodDecorator {
  return createUpdateDecorator('onStoryUpdate', 'story_update');
}

export function OnDeleteStory(): MethodDecorator {
  return createUpdateDecorator('onDeleteStory', 'delete_story');
}

export function OnBotReactionUpdate(): MethodDecorator {
  return createUpdateDecorator('onBotReactionUpdate', 'bot_reaction');
}

export function OnBotReactionCountUpdate(): MethodDecorator {
  return createUpdateDecorator('onBotReactionCountUpdate', 'bot_reaction_count');
}

export function OnBusinessConnectionUpdate(): MethodDecorator {
  return createUpdateDecorator('onBusinessConnectionUpdate', 'business_connection');
}

export function OnNewBusinessMessage(): MethodDecorator {
  return createUpdateDecorator('onNewBusinessMessage', 'new_business_message');
}

export function OnEditBusinessMessage(): MethodDecorator {
  return createUpdateDecorator('onEditBusinessMessage', 'edit_business_message');
}

export function OnBusinessMessageGroup(): MethodDecorator {
  return createUpdateDecorator('onBusinessMessageGroup', 'business_message_group');
}

export function OnDeleteBusinessMessage(): MethodDecorator {
  return createUpdateDecorator('onDeleteBusinessMessage', 'delete_business_message');
}
