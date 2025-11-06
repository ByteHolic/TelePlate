import { METADATA_KEYS } from './metadata';

export class DIContainer {
  private static instances = new Map<any, any>();
  private static providers = new Map<any, { useClass?: any; useValue?: any; useFactory?: Function }>();

  static register(token: any, provider: any): void {
    if (typeof provider === 'function') {
      this.providers.set(token, { useClass: provider });
    } else if (provider.useClass) {
      this.providers.set(token, { useClass: provider.useClass });
    } else if (provider.useValue !== undefined) {
      this.providers.set(token, { useValue: provider.useValue });
      this.instances.set(token, provider.useValue);
    } else if (provider.useFactory) {
      this.providers.set(token, { useFactory: provider.useFactory });
    }
  }

  static resolve<T>(token: any): T {
    if (this.instances.has(token)) {
      return this.instances.get(token);
    }

    const provider = this.providers.get(token);
    if (!provider) {
      const tokenName = token?.name || token?.toString?.() || 'Unknown';
      throw new Error(`No provider found for ${tokenName}`);
    }

    if (provider.useValue !== undefined) {
      return provider.useValue;
    }

    if (provider.useFactory) {
      const instance = provider.useFactory(this);
      this.instances.set(token, instance);
      return instance;
    }

    const targetClass = provider.useClass;
    const instance = this.createInstance(targetClass);
    this.instances.set(token, instance);
    return instance;
  }

  private static createInstance(targetClass: any): any {
    const customTokens = Reflect.getMetadata(METADATA_KEYS.INJECT_TOKENS, targetClass) || {};
    const paramTypes = Reflect.getMetadata(METADATA_KEYS.PARAM_TYPES, targetClass) || [];
    
    const dependencies = paramTypes.map((paramType: any, index: number) => {
      if (customTokens[index] !== undefined) {
        return this.resolve(customTokens[index]);
      }
      
      if (!paramType || paramType === Object || paramType.name === 'Object') {
        throw new Error(
          `Cannot resolve dependency at index ${index} for ${targetClass.name}. Use @Inject(TOKEN).`
        );
      }
      
      return this.resolve(paramType);
    });

    return new targetClass(...dependencies);
  }

  static clear(): void {
    this.instances.clear();
    this.providers.clear();
  }

  static has(token: any): boolean {
    return this.providers.has(token);
  }
}
