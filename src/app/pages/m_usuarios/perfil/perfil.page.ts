import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class PerfilPage implements OnInit {

  nombre = '';
  apellidos = '';
  email = '';
  rut = '';
  fecha_nacimiento = '';
  residencia = '';
  telefono = '';

  private apiUrl = 'http://127.0.0.1:8000/api/usuarios/perfil/';

  constructor(
    private http: HttpClient,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private router: Router
  ) {}

  async ngOnInit() {
    this.cargarPerfil();
  }

  async cargarPerfil() {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando perfil...',
      spinner: 'crescent'
    });
    await loading.present();

    this.http.get(this.apiUrl).subscribe({
      next: async (user: any) => {
        await loading.dismiss();

        this.nombre = user.nombre;
        this.apellidos = user.apellidos;
        this.email = user.email;
        this.rut = user.rut;
        this.fecha_nacimiento = user.fecha_nacimiento;
        this.residencia = user.residencia;
        this.telefono = user.telefono;
      },
      error: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error al cargar el perfil',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  async guardarCambios() {
    const loading = await this.loadingCtrl.create({
      message: 'Guardando cambios...',
      spinner: 'crescent'
    });
    await loading.present();

    const body = {
      nombre: this.nombre,
      apellidos: this.apellidos,
      fecha_nacimiento: this.fecha_nacimiento,
      residencia: this.residencia,
      telefono: this.telefono
    };

    this.http.patch(this.apiUrl, body).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Perfil actualizado',
          duration: 2000,
          color: 'success'
        });
        await toast.present();
      },
      error: async (err) => {
        await loading.dismiss();
        const msg = err.error?.fecha_nacimiento || 'Error al actualizar el perfil';

        const toast = await this.toastCtrl.create({
          message: msg,
          duration: 2500,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  cambiarPassword() {
    this.router.navigate(['/cambiar-password']);
  }

  eliminarCuenta() {
    this.router.navigate(['/eliminar-cuenta']);
  }

}
