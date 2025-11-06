import 'reflect-metadata';
import { METADATA_KEYS } from '@core/di/metadata';

export function Injectable(): ClassDecorator {
  return (target: any) => {
    Reflect.defineMetadata(METADATA_KEYS.INJECTABLE, true, target);
    return target;
  };
}
