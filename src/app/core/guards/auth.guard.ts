import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/**
 * Guard para proteger rotas que necessitam autenticação
 * Usa função moderna em vez de classe (Angular 20 best practice)
 */
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  // Verifica se o usuário está autenticado
  const isAuthenticated = typeof window !== 'undefined'
    ? localStorage.getItem('isLoggedIn') === 'true'
    : false;

  if (!isAuthenticated) {
    router.navigate(['/auth/login']);
    return false;
  }

  return true;
};

/**
 * Guard para proteger rotas que devem ser acessadas apenas por usuários não autenticados
 * Exemplo: página de login não deve ser acessível se já estiver logado
 */
export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);

  const isAuthenticated = typeof window !== 'undefined'
    ? localStorage.getItem('isLoggedIn') === 'true'
    : false;

  if (isAuthenticated) {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};
