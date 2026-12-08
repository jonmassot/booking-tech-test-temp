import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'booking',
    title: 'Book a flight',
    loadComponent: () => import('./features/booking/booking').then((m) => m.Booking),
  },
  { path: '**', redirectTo: '' },
];
