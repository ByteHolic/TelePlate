export interface Provider {
  provide: any;
  useClass?: any;
  useValue?: any;
  useFactory?: (container: any) => any;
}

export interface ModuleMetadata {
  imports?: any[];
  providers?: Array<any | Provider>;
  updates?: any[];
  exports?: any[];
}
