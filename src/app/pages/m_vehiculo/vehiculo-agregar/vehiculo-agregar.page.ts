import { Component } from '@angular/core';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { VehiculosService } from '../../../services/vehiculos.service';

@Component({
  standalone: true,
  selector: 'app-vehiculo-agregar',
  templateUrl: './vehiculo-agregar.page.html',
  styleUrls: ['./vehiculo-agregar.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class VehiculoAgregarPage {

  patente = '';
  alias = '';

  // Datos completos
  marca = '';
  modelo = '';
  anio: number | null = null;
  color = '';
  tipo = 'auto';

  mostrarCampos = false;

  constructor(
    private vehiculosService: VehiculosService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private router: Router
  ) {}

  // -------------------------------------------------------
  // 🔍 Paso 1 — Verificar patente
  // -------------------------------------------------------
  async verificarPatente() {
    if (!this.patente.trim()) {
      this.mensaje('Ingresa una patente válida', 'danger');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Verificando...',
      spinner: 'crescent'
    });
    await loading.present();

    this.vehiculosService.verificarPatente(this.patente).subscribe({
      next: async (resp: any) => {
        await loading.dismiss();

        // 1️⃣ YA REGISTRADO POR UN USUARIO
        if (resp.status === 'registrado') {
          this.mensaje(resp.message, 'danger');
          this.mostrarCampos = false;
          return;
        }

        // 2️⃣ EXISTE EN VEHICULODATA → AUTOCOMPLETAMOS
        if (resp.status === 'data') {
          this.marca = resp.marca;
          this.modelo = resp.modelo;
          this.anio = resp.anio;
          this.color = resp.color;
          this.tipo = resp.tipo;
          this.mostrarCampos = true;
          this.mensaje('Datos obtenidos automáticamente', 'success');
          return;
        }

        // 3️⃣ NUEVO → FORMULARIO VACÍO
        if (resp.status === 'nuevo') {
          this.mostrarCampos = true;
          this.mensaje('Patente no encontrada, completa los datos', 'warning');
          return;
        }
      },
      error: async () => {
        await loading.dismiss();
        this.mensaje('Error al verificar patente', 'danger');
      }
    });
  }

  // -------------------------------------------------------
  // 💾 Guardar vehículo
  // -------------------------------------------------------
  async guardar() {
    if (!this.patente.trim()) {
      this.mensaje('Debes ingresar una patente', 'danger');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Guardando vehículo...',
      spinner: 'crescent'
    });
    await loading.present();

    const body = {
      patente: this.patente.toUpperCase(),
      alias: this.alias,
      marca: this.marca,
      modelo: this.modelo,
      año: this.anio,
      color: this.color,
      tipo: this.tipo,
    };

    this.vehiculosService.agregarVehiculo(body).subscribe({
      next: async () => {
        await loading.dismiss();
        this.mensaje('Vehículo agregado correctamente', 'success');
        this.router.navigate(['/tabs/vehiculos']);
      },
      error: async (err) => {
        await loading.dismiss();
        this.mensaje(err.error?.patente || 'Error al agregar vehículo', 'danger');
      }
    });
  }

  volver() {
    this.router.navigate(['/tabs/vehiculos']);
  }

  async mensaje(text: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: text,
      duration: 2000,
      color
    });
    toast.present();
  }

}

