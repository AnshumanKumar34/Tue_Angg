import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.router.navigate(['/login']);
      return false;
    }

    const requiredRole = route.data['role'];  // 👈 read from route config

    // if no specific role required → allow any logged-in user
    if (!requiredRole) {
      return true;
    }

    // check if user has required role
    if (currentUser.role === requiredRole) {
      return true;
    }

    // 🚫 Role mismatch → redirect
    console.warn(`❌ Access denied. Required: ${requiredRole}, but user is ${currentUser.role}`);
    this.router.navigate(['/unauthorized']); // 👈 create this page
    return false;
  }
}