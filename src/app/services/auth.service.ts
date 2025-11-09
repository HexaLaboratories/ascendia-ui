import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private backendUrl = 'http://localhost:8080'; // Assuming ascendia-service runs on port 8080

  constructor(private http: HttpClient, private router: Router) { }

  loginWithGoogle() {
    // This will redirect to the backend for Google authentication
    window.location.href = `${this.backendUrl}/oauth2/authorization/google`;
  }

  isAuthenticated(): boolean {
    // For now, we'll check for a token in local storage.
    // The backend will need to provide a way to set this token after successful login.
    return !!localStorage.getItem('token');
  }

  handleLoginSuccess(token: string, name: string, email: string, picture: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('name', name);
    localStorage.setItem('email', email);
    localStorage.setItem('picture', picture);
    this.router.navigate(['/dashboard']);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    localStorage.removeItem('picture');
    this.router.navigate(['/login']);
  }
}
