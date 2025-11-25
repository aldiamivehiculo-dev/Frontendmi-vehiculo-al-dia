import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login-fiscalizador',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule
  ]
})
export class LoginPage {

  email: string = '';
  password: string = '';
  loading = false;
  errorMessage: string = '';

  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  loginFiscalizador() {
    this.errorMessage = '';
    this.loading = true;

    const data = {
      email: this.email,
      password: this.password
    };

    this.http.post(`${this.apiUrl}/token/`, data).subscribe({
      next: (res: any) => {
        this.loading = false;

        const rol = res?.user?.rol;

        // guardar token
        localStorage.setItem('access', res.access);
        localStorage.setItem('refresh', res.refresh);
        localStorage.setItem('rol', rol);

        if (rol === 'fiscalizador') {
          this.router.navigate(['/fiscalizador/home']);
        } else {
          this.errorMessage = 'Acceso no autorizado. Rol incorrecto.';
        }
      },
      error: err => {
        this.loading = false;
        this.errorMessage = 'Credenciales inválidas.';
      }
    });
  }
}
