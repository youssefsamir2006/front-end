import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map, take } from 'rxjs/operators';
import { Observable } from 'rxjs';

export const adminGuard: CanActivateFn = (route, state): Observable<boolean> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.user.pipe(
    take(1), // Take the latest value and complete
    map(user => {
      if (user && user.role === 'admin') {
        return true;
      } else if (user) {
        // Logged in, but not an admin
        router.navigate(['/']); // Redirect to home
        return false;
      } else {
        // Not logged in
        router.navigate(['/login']);
        return false;
      }
    })
  );
};
