import 'reflect-metadata';
import { METADATA_KEYS } from '@core/di/metadata';

export function Inject(token: any): ParameterDecorator {
  return (target: any, propertyKey: string | symbol | undefined, parameterIndex: number) => {
    const existingTokens = Reflect.getMetadata(METADATA_KEYS.INJECT_TOKENS, target) || {};
    existingTokens[parameterIndex] = token;
    Reflect.defineMetadata(METADATA_KEYS.INJECT_TOKENS, existingTokens, target);
  };
}
