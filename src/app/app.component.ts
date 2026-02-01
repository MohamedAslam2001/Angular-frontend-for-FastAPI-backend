import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  constructor(private auth: AuthService) {}

  isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }

  getUsername(): string {
    return this.auth.getUsername();
  }

  logout() {
    localStorage.removeItem('token');
    window.location.reload();
  }
}
