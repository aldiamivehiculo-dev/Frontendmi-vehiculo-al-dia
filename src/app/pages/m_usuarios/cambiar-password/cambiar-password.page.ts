import { Component } from '@angular/core';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cambiar-password',
  templateUrl: './cambiar-password.page.html',
  styleUrls: ['./cambiar-password.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CambiarPasswordPage {

  new_password = '';
  confirm_password = '';

  private apiUrl = 'http://127.0.0.1:8000/api/usuarios/cambiar-password/';

  constructor(
    private http: HttpClient,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private router: Router
  ) {}

  async cambiarPassword() {

    if (this.new_password !== this.confirm_password) {
      const toast = await this.toastCtrl.create({
        message: 'Las contraseñas no coinciden',
        duration: 2000,
        color: 'danger'
      });
      return toast.present();
    }

    const loading = await this.loadingCtrl.create({
      message: 'Actualizando contraseña...',
      spinner: 'crescent'
    });
    await loading.present();

    const body = {
      new_password: this.new_password
    };

    this.http.post(this.apiUrl, body).subscribe({
      next: async () => {
        await loading.dismiss();

        const toast = await this.toastCtrl.create({
          message: 'Contraseña actualizada',
          duration: 2000,
          color: 'success'
        });
        await toast.present();

        this.router.navigate(['/tabs/perfil']);
      },
      error: async () => {
        await loading.dismiss();

        const toast = await this.toastCtrl.create({
          message: 'Error al actualizar contraseña',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

}
