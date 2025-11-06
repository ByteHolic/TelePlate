import 'reflect-metadata';
import { METADATA_KEYS } from '@core/di/metadata';
import type { ModuleMetadata } from '@core/interfaces/module.interface';

export function Module(metadata: ModuleMetadata): ClassDecorator {
  return (target: any) => {
    Reflect.defineMetadata(METADATA_KEYS.MODULE, metadata, target);
    return target;
  };
}
