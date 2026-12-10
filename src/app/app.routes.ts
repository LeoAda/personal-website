import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Léo Arnoult De Almeida',
    loadComponent: () => import('./about/about').then((m) => m.About),
  },
];
