import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MMantenimientoService } from 'src/app/services/mantenimiento.service';
import { AlertController, LoadingController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-editar-mantenimiento',
  templateUrl: './editar.page.html',
  styleUrls: ['./editar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class EditarPage implements OnInit {

  private fb = inject(FormBuilder);
  private mantenimientoService = inject(MMantenimientoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private loadingCtrl = inject(LoadingController);

  mantenimientoId!: number;
  vehiculoId!: number;

  form = this.fb.group({
    descripcion: ['', Validators.required],
    kilometraje: ['', [Validators.required, Validators.min(1)]],
    fecha: ['', Validators.required],
    costo: ['', [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.mantenimientoId = Number(this.route.snapshot.paramMap.get('id'));
    this.vehiculoId = Number(this.route.snapshot.paramMap.get('vehiculoId'));
    this.cargarDatos();
  }

  async cargarDatos() {
    const loading = await this.loadingCtrl.create({ message: 'Cargando...' });
    await loading.present();

    this.mantenimientoService.listarMantenimientos(this.vehiculoId).subscribe({
      next: async (lista) => {
        const mant = lista.find((m: any) => m.id === this.mantenimientoId);

        if (mant) {
          this.form.patchValue({
            descripcion: mant.descripcion,
            kilometraje: mant.kilometraje,
            fecha: mant.fecha,
            costo: mant.costo
          });
        }

        await loading.dismiss();
      },
      error: async () => {
        await loading.dismiss();
        this.mostrarAlerta('Error', 'No se pudo cargar el mantenimiento.');
      }
    });
  }

  async actualizar() {
    if (this.form.invalid) {
      this.mostrarAlerta('Error', 'Completa todos los campos.');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Actualizando...' });
    await loading.present();

    this.mantenimientoService.actualizarMantenimiento(
      this.mantenimientoId,
      this.form.value
    ).subscribe({
      next: async () => {
        await loading.dismiss();
        this.mostrarAlerta('Éxito', 'Mantenimiento actualizado.');

        // ✅ RUTA FINAL CORRECTA
        this.router.navigate([`/tabs/mantenimientos/listar/${this.vehiculoId}`]);
      },
      error: async () => {
        await loading.dismiss();
        this.mostrarAlerta('Error', 'Error al actualizar.');
      }
    });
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
