import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage {

  email: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController
  ) {}

  // -------------------------------------
  // 🔥 LOGIN FUNCIONAL CON TOKEN + NAVEGACIÓN
  // -------------------------------------
  async login() {

    this.authService.login(this.email, this.password).subscribe({
      next: async (res: any) => {

        // GUARDAR TOKEN 🔥
        await this.authService.saveToken(res.access, res.refresh);

        console.log("TOKEN GUARDADO:", await this.authService.getToken());

        // MENSAJE DE ÉXITO
        const toast = await this.toastController.create({
          message: 'Inicio de sesión exitoso',
          duration: 1500,
          color: 'success'
        });
        await toast.present();

        // 🚀 NAVEGAR A HOME DEL USUARIO
        this.router.navigate(['/tabs/home']);
      },

      // -------------------------------------
      // MANEJO DE ERROR
      // -------------------------------------
      error: async (err: any) => {
        const toast = await this.toastController.create({
          message: err.error?.detail || 'Credenciales incorrectas',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/registro']);
  }
}
