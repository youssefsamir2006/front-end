import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { map } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check local storage directly for a synchronous check on initial load
  const userDataString = localStorage.getItem('userData');
  if (!userDataString) {
    router.navigate(['/login']);
    return false;
  }

  // Use the service's user BehaviorSubject for an observable-based check
  return authService.user.pipe(
    map(user => {
      if (user) {
        return true;
      } else {
        router.navigate(['/login']);
        return false;
      }
    })
  );
};
