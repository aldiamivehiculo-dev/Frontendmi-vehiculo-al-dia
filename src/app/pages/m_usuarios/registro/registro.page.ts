import { Component } from '@angular/core';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class RegistroPage {

  // CAMPOS DEL FORMULARIO
  rut: string = '';
  email: string = '';
  nombre: string = '';
  apellidos: string = '';
  residencia: string = '';
  fecha_nacimiento: string = '';
  telefono: string = '';
  password: string = '';

  private apiUrl = 'http://127.0.0.1:8000/api/usuarios/registro/';

  constructor(
    private http: HttpClient,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private router: Router
  ) {}

  // -----------------------------------
  // REGISTRAR USUARIO
  // -----------------------------------
  async registrar() {
    const loading = await this.loadingCtrl.create({
      message: 'Creando cuenta...',
      spinner: 'crescent'
    });
    await loading.present();

    const body = {
      rut: this.rut,
      email: this.email,
      nombre: this.nombre,
      apellidos: this.apellidos,
      residencia: this.residencia,
      fecha_nacimiento: this.fecha_nacimiento,
      telefono: this.telefono,
      password: this.password,
    };

    this.http.post(this.apiUrl, body).subscribe({
      next: async () => {
        await loading.dismiss();

        const toast = await this.toastCtrl.create({
          message: 'Cuenta creada correctamente',
          duration: 2000,
          color: 'success'
        });
        await toast.present();

        this.router.navigate(['/login']);
      },

      error: async (err) => {
        await loading.dismiss();

        const msg =
          err.error?.rut ||
          err.error?.email ||
          err.error?.detail ||
          'Error al registrar. Revisa los datos.';

        const toast = await this.toastCtrl.create({
          message: msg,
          duration: 2500,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  // -----------------------------------
  // VOLVER AL LOGIN
  // -----------------------------------
  goToLogin() {
    this.router.navigate(['/login']);
  }
}
