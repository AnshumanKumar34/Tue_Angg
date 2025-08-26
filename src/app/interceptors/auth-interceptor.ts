import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let token: string | null = null;

    try {
      const currentUser = localStorage.getItem('currentUser');
      if (currentUser) {
        const parsed = JSON.parse(currentUser);
        token = parsed?.token || null;
      }
    } catch (e) {
      console.error("❌ Failed to parse currentUser from localStorage", e);
    }

    if (token && token !== 'null') {
      console.log("➡️ Attaching JWT Token:", token);

      const headersConfig: any = { Authorization: `Bearer ${token}` };

      if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
        headersConfig['Content-Type'] = 'application/json';
      }

      request = request.clone({ setHeaders: headersConfig });
      console.log("➡️ Headers after attaching token:", request.headers.keys());
    } else {
      console.warn("⚠️ No valid JWT token found in local storage.");
    }

    return next.handle(request);
  }
}