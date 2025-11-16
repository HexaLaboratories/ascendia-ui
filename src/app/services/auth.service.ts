import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private backendUrl = environment.backendUrl; // Assuming ascendia-service runs on port 8080
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  loggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient, private router: Router) { }

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  loginWithGoogle() {
    // This will redirect to the backend for Google authentication
    window.location.href = `${this.backendUrl}/oauth2/authorization/google`;
  }

  handleLoginSuccess(token: string, name: string, email: string, picture: string, given_name: string, family_name: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('name', name);
    localStorage.setItem('email', email);
    localStorage.setItem('picture', picture);
    localStorage.setItem('given_name', given_name);
    localStorage.setItem('family_name', family_name);
    this.loggedIn.next(true);
    this.router.navigate(['/dashboard']);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    localStorage.removeItem('picture');
    localStorage.removeItem('given_name');
    localStorage.removeItem('family_name');
    this.loggedIn.next(false);
    window.location.href = '/login';
  }

  getFirstName(): string | null {
    return localStorage.getItem('given_name');
  }

  getUserPicture(): string | null {
    return localStorage.getItem('picture');
  }

  getUserEmail(): string | null {
    return localStorage.getItem('email');
  }
}
