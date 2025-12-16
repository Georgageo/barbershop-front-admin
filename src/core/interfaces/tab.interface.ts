import { Injector } from '@angular/core';

export interface Tab {
  icon?: string;
  label: string;
  value: string;
  component: any;
  allowedRoles?: string[];
  injector?: Injector;
  inputs?: any;
}
