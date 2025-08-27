import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
   const router = inject(Router);

  // Verifica se o usuário está logado
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (!isLoggedIn) {
    // Redireciona para login se não estiver autenticado
    router.navigate(['/login']);
    return false;
  }
  return true;
};
