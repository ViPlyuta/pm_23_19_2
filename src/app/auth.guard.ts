import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './services/auth.service';
import { catchError,map } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

 canActivate(
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): Observable<boolean> | Promise<boolean> | boolean {
  return this.authService.isAuthenticated().pipe(
    map((isAuthenticated: boolean) => {
      if (isAuthenticated) {
        console.log('User is authenticated');
        return true;
      } else {
        console.log('User is not authenticated');
        this.router.navigate(['/login']);  
        return false;
      }
    }),
      catchError(err => {
      
        if (err.status === 403) {
        
          console.log('Access forbidden (403), redirecting to login');
          this.router.navigate(['/login']);
        } else {
        
          console.log('An error occurred:', err);
        }

        return of(false);  
      })
  );
}
}