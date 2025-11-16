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

  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    // The login process is a redirect, so we don't need to check for the Google auth URL.
    // We should, however, ignore the callback URL which might not need an auth token.
    if (request.url.includes('/login/callback')) {
      // 1. If it's a login callback request, pass it through without modification.
      return next.handle(request);
    }

    // For all other API calls, get the token.
    const token = localStorage.getItem('token');

    if (token) {
      // 2. Clone the request and add the Authorization header.
      const clonedRequest = request.clone({ headers: request.headers.set('Authorization', `Bearer ${token}`) });
      return next.handle(clonedRequest);
    }

    return next.handle(request);
  }
}