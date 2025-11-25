import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-vehiculos',
  templateUrl: './vehiculos.page.html',
  styleUrls: ['./vehiculos.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class VehiculosPage implements OnInit {

  vehiculos: any[] = [];
  apiUrl = 'http://127.0.0.1:8000/api/vehiculos/listar/';

  constructor(
    private http: HttpClient,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarVehiculos();
  }

  async cargarVehiculos() {
    const loading = await this.loadingCtrl.create({ 
      message: 'Cargando vehículos...' 
    });
    await loading.present();

    this.http.get(this.apiUrl).subscribe({
      next: async (data: any) => {
        this.vehiculos = data;
        await loading.dismiss();
      },
      error: async () => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error al cargar vehículos',
          color: 'danger',
          duration: 2000
        });
        await toast.present();
      }
    });
  }

  // ➤ CORRECTO: agregar vehículo
  irAgregar() {
    this.router.navigate(['/tabs/vehiculo-agregar']);
  }

  // ➤ CORRECTO: ver detalle de un vehículo
  irDetalle(id: number) {
    this.router.navigate([`/tabs/vehiculo/${id}`]);
  }
}
