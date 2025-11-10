import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
  },
  {
    path: 'stock',
    loadComponent: () => import('./pages/stock/stock').then(m => m.Stock),
  },
  {
    path: 'biblioteca',
    loadChildren: () => import('./pages/biblioteca/biblioteca.routes').then(m => m.bibliotecaRoutes)
  },
  {
    path: 'reactive',
    loadComponent: () => import('./pages/reactive-forms/reactive-forms').then(m => m.ReactiveForms),
  },
  {
    path: 'reactive-stock',
    loadComponent: () => import('./pages/reactive-stock/reactive-stock').then(m => m.ReactiveStock),
  },

  {
    path: '**', 
    redirectTo: 'biblioteca',
  },
];
