import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private credentials = '';
  login(username: string, password: string): void {
    this.credentials = 'Basic ' + btoa(`${username}:${password}`);
  }
  logout(): void { this.credentials = ''; }
  get token(): string { return this.credentials; }
  get isLoggedIn(): boolean { return !!this.credentials; }
}
