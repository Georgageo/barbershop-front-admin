import { Routes } from '@angular/router';

export const routes: Routes = [
   {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(
        (component) => component.DashboardComponent
      ),
    canActivate: [],
    children: [
       {
        path: 'products',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/dashboard/products/products').then(
            (component) => component.ProductsComponent
          ),
        canActivate: [],
      },
      {
        path: 'settings',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/dashboard/settings/settings').then(
            (component) => component.SettingsComponent
          ),
        canActivate: [],
      },
    ]
  }
];
