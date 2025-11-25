import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, LoadingController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VehiculosService } from '../../../services/vehiculos.service';

@Component({
  standalone: true,
  selector: 'app-vehiculo-detalle',
  templateUrl: './vehiculo-detalle.page.html',
  styleUrls: ['./vehiculo-detalle.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class VehiculoDetallePage implements OnInit {

  id!: number;

  // datos completos
  patente = '';
  marca = '';
  modelo = '';
  anio: any = '';
  color = '';
  tipo = 'auto';
  alias = '';

  constructor(
    private route: ActivatedRoute,
    private vehiculosService: VehiculosService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarDetalle();
  }

  async cargarDetalle() {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando vehículo...',
      spinner: 'crescent'
    });
    await loading.present();

    this.vehiculosService.verVehiculo(this.id).subscribe({
      next: async (v: any) => {
        await loading.dismiss();
        this.patente = v.patente;
        this.marca = v.marca;
        this.modelo = v.modelo;
        this.anio = v.año;
        this.color = v.color;
        this.tipo = v.tipo || 'auto';
        this.alias = v.alias;
      },
      error: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error al cargar vehículo',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  async guardarCambios() {
    const loading = await this.loadingCtrl.create({
      message: 'Actualizando vehículo...',
      spinner: 'crescent'
    });
    await loading.present();

    const body = {
      alias: this.alias,
      color: this.color,
      tipo: this.tipo
    };

    this.vehiculosService.actualizarVehiculo(this.id, body).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Vehículo actualizado',
          duration: 2000,
          color: 'success'
        });
        await toast.present();
        this.router.navigate(['/tabs/vehiculos']);
      },
      error: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error al actualizar vehículo',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  async confirmarEliminar() {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar vehículo',
      message: '¿Seguro que deseas eliminar este vehículo?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => this.eliminar()
        }
      ]
    });
    await alert.present();
  }

  async eliminar() {
    const loading = await this.loadingCtrl.create({
      message: 'Eliminando vehículo...',
      spinner: 'crescent'
    });
    await loading.present();

    this.vehiculosService.eliminarVehiculo(this.id).subscribe({
      next: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Vehículo eliminado',
          duration: 2000,
          color: 'success'
        });
        await toast.present();
        this.router.navigate(['/tabs/vehiculos']);
      },
      error: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error al eliminar vehículo',
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  volver() {
    this.router.navigate(['/tabs/vehiculos']);
  }

  // 👉 BOTÓN DOCUMENTOS DEL VEHÍCULO
  irDocumentos() {
    this.router.navigate(['/tabs/documentos-lista', this.id]);
  }

  // 👉 IR AL MÓDULO DE MANTENIMIENTOS
  irMantenimientos() {
    this.router.navigate([`/tabs/mantenimientos/listar/${this.id}`]);
}

}
