import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: any = {
    email: '',
    password: '',
  };

  router = inject(Router);

  handleSubmission(): void {
    if (this.loginObj.email == 'admin@gmail.com' && this.loginObj.password == 'admin123') {
      alert('Login Successful!');
      this.router.navigateByUrl('data-binding');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  }
}
