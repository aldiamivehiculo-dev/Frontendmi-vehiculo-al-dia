import { Component } from '@angular/core';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-eliminar-cuenta',
  templateUrl: './eliminar-cuenta.page.html',
  styleUrls: ['./eliminar-cuenta.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class EliminarCuentaPage {

  private apiUrl = 'http://127.0.0.1:8000/api/usuarios/eliminar-cuenta/';

  constructor(
    private http: HttpClient,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private router: Router
  ) {}

  async eliminar() {
    const loading = await this.loadingCtrl.create({
      message: 'Eliminando cuenta...',
      spinner: 'crescent'
    });
    await loading.present();

    this.http.delete(this.apiUrl).subscribe({
      next: async () => {
        await loading.dismiss();

        // Limpiar tokens
        localStorage.clear();

        const toast = await this.toastCtrl.create({
          message: 'Cuenta eliminada correctamente',
          duration: 2000,
          color: 'success'
        });
        await toast.present();

        this.router.navigate(['/login']);
      },
      error: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error al eliminar cuenta',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  volverPerfil() {
    this.router.navigate(['/tabs/perfil']);
  }

}
