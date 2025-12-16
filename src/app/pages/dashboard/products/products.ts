import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Toolbar } from 'primeng/toolbar';
import { IconField } from 'primeng/iconfield';
import { InputTextModule } from 'primeng/inputtext';
import { InputIcon } from 'primeng/inputicon';
import { SplitButton } from 'primeng/splitbutton';

import { Product } from '../../../../core/interfaces/product.interface';
import { MenuItem } from 'primeng/api';
import { DialogComponent } from '../../../../core/components/dialog/dialog';

@Component({
  selector: 'app-products',
  imports: [
    CardModule, 
    ButtonModule,
    Toolbar,
    InputTextModule,
    DialogComponent
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent {
  products: Product[];
  items: MenuItem[] | undefined;
  showDialog = false;

  constructor() {
    this.items = [
      {
          label: 'Update',
          icon: 'pi pi-refresh'
      },
      {
          label: 'Delete',
          icon: 'pi pi-times'
      }
    ];
    this.products = [
      {
        id: 1,
        name: "Premium Hair Pomade",
        description: "High-hold styling pomade for the perfect look. Water-based formula for easy washout.",
        image: "product-1.png",
        price: 10.00
      },
      {
        id: 2,
        name: "Beard Oil Collection",
        description: "Nourishing beard oil with natural ingredients. Keeps your beard soft and healthy.",
        image: "product-2.png",
        price: 12.00
      },
      {
        id: 3,
        name: "Professional Hair Clippers",
        description: "Professional-grade clippers for precise cuts. Durable and reliable for home use.",
        image: "product-3.png",
        price: 9.50
      },
      {
        id: 4,
        name: "Straight Razor Set",
        description: "Classic straight razor with leather strop. Perfect for traditional shaving experience.",
        image: "product-4.png",
        price: 12.30
      }
    ]
  }

  public onEdit() {
    console.log('Test')
    this.showDialog = true;
  }

  public onSave() {}

  public onDialogSubmit(event: any) {
    console.log('Event: ', event)
  }
}
