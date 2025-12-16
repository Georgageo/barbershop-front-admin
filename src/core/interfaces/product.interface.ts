import { Injector } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  image?: string;
}
 