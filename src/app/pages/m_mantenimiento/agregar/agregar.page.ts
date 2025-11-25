import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MMantenimientoService } from 'src/app/services/mantenimiento.service';
import { AlertController, LoadingController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agregar-mantenimiento',
  templateUrl: './agregar.page.html',
  styleUrls: ['./agregar.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class AgregarPage implements OnInit {

  private fb = inject(FormBuilder);
  private mantenimientoService = inject(MMantenimientoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private loadingCtrl = inject(LoadingController);

  vehiculoId!: number;

  form = this.fb.group({
    descripcion: ['', Validators.required],
    kilometraje: ['', [Validators.required, Validators.min(1)]],
    fecha: ['', Validators.required],
    costo: ['', [Validators.required, Validators.min(1)]]
  });

  ngOnInit() {
    this.vehiculoId = Number(this.route.snapshot.paramMap.get('vehiculoId'));
  }

  async registrar() {
    if (this.form.invalid) {
      this.mostrarAlerta('Error', 'Completa todos los campos.');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Guardando...' });
    await loading.present();

    const data = {
      vehiculo: this.vehiculoId,
      ...this.form.value
    };

    this.mantenimientoService.registrarMantenimiento(data).subscribe({
      next: async () => {
        await loading.dismiss();
        this.mostrarAlerta('Éxito', 'Mantenimiento registrado.');

        // ✅ RUTA CORRECTA → volver a la lista REAL
        this.router.navigate([`/tabs/mantenimientos/listar/${this.vehiculoId}`]);
      },
      error: async () => {
        await loading.dismiss();
        this.mostrarAlerta('Error', 'Ocurrió un problema.');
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
