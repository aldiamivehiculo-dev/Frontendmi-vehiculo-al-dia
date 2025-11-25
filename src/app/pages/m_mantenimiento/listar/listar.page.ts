import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MMantenimientoService } from 'src/app/services/mantenimiento.service';
import { AlertController, LoadingController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listar-mantenimientos',
  templateUrl: './listar.page.html',
  styleUrls: ['./listar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ListarPage implements OnInit {

  private mantenimientoService = inject(MMantenimientoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private loadingCtrl = inject(LoadingController);

  mantenimientos: any[] = [];
  vehiculoId!: number;

  constructor() {}

  ngOnInit() {
    this.vehiculoId = Number(this.route.snapshot.paramMap.get('vehiculoId'));
    this.cargarMantenimientos();
  }

  async cargarMantenimientos() {
    const loading = await this.loadingCtrl.create({ message: 'Cargando mantenimientos...' });
    await loading.present();

    this.mantenimientoService.listarMantenimientos(this.vehiculoId).subscribe({
      next: async (data) => {
        this.mantenimientos = data;
        await loading.dismiss();
      },
      error: async () => {
        await loading.dismiss();
        this.mostrarAlerta('Error', 'No se pudo cargar los mantenimientos.');
      }
    });
  }

  // 👉 RUTAS CORRECTAS
  agregarMantenimiento() {
    this.router.navigate([`/tabs/mantenimientos/agregar/${this.vehiculoId}`]);
  }

  editarMantenimiento(id: number) {
    this.router.navigate([`/tabs/mantenimientos/editar/${id}/${this.vehiculoId}`]);
  }

  async eliminarMantenimiento(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: '¿Deseas eliminar este mantenimiento?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            this.mantenimientoService.eliminarMantenimiento(id).subscribe({
              next: () => {
                this.mantenimientos = this.mantenimientos.filter(m => m.id !== id);
              },
              error: () => {
                this.mostrarAlerta('Error', 'No se pudo eliminar.');
              }
            });
          }
        }
      ]
    });

    await alert.present();
  }

  async mostrarAlerta(titulo: string, mensaje: string) {
    const alert = await this.alertCtrl.create({
      header: titulo,
      message: mensaje,
      buttons: ['OK']
    });
    await alert.present();
  }
}
