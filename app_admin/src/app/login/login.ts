import { Component, inject, signal, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private http = inject(HttpClient);
  loginSuccess = output<void>();

  email = '';
  password = '';
  message = signal('');

  login(): void {
    this.http.post<{ token: string }>(
      'http://localhost:3000/api/login',
      {
        email: this.email,
        password: this.password
      }
    ).subscribe({
      next: (response) => {
        sessionStorage.setItem('travlr-token', response.token);
        this.message.set('Login successful!');
        this.loginSuccess.emit();
      },
      error: () => {
        this.message.set('Incorrect email or password.');
      }
    });
  }
}
