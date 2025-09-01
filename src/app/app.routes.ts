import { Routes } from '@angular/router';

export const routes: Routes = [
  // Rota de autenticação simples (temporária)
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login),
    pathMatch: 'full'
  },

  // Rotas do dashboard (versão simplificada)
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/layout/dashboard-layout-simple.component').then(m => m.DashboardLayoutComponent),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./features/dashboard/home/home').then(m => m.Home),
        pathMatch: 'full'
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
