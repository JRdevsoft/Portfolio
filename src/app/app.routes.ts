
import { Routes } from '@angular/router';

export const routes: Routes = [
   {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'messages',
    loadComponent: () => import('./pages/messages/messages.component').then((m) => m.MessagesComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];
