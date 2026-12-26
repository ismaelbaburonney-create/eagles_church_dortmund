import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Protects admin-only routes.
 * Unauthenticated users are redirected to /login.
 * Authenticated users proceed to the component, which verifies admin status
 * and displays an access-required notice (without loading admin data) if not authorized.
 */
export const adminGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isAdmin = await authService.isCurrentUserAdmin();
  if (isAdmin || authService.isAuthenticatedSync()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
