import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Rotas de autenticação protegidas para guests
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login').then(m => m.Login),
        canActivate: [guestGuard]
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },

  // Rotas do dashboard protegidas por autenticação
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/layout/dashboard-layout-simple.component').then(m => m.DashboardLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'home',
        loadComponent: () => import('./features/dashboard/home/home').then(m => m.Home)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },

  // Rota raiz redireciona para dashboard
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  // Rota de fallback para páginas não encontradas
  {
    path: '**',
    loadComponent: () => import('./features/error/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
