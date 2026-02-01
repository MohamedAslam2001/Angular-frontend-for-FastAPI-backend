import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
   styleUrls: ['./login.component.css'] 
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private auth: AuthService) {}

  login() {
  this.auth.login({ email: this.email, password: this.password })
    .subscribe({
      next: (res) => {
        this.auth.saveToken(res.access_token);
        window.location.reload();
      },
      error: (err) => {
        alert(err.error.detail);  
      }
    });
}


  register() {
  this.auth.register({ email: this.email, password: this.password })
    .subscribe({
      next: () => {
        alert('Registered Successfully');
      },
      error: (err) => {
        alert(err.error.detail); 
      }
    });
}

}
