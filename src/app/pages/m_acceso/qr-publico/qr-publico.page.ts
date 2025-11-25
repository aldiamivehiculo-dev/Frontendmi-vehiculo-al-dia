import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { 
  IonContent, IonHeader, IonToolbar, IonTitle
} from '@ionic/angular/standalone';

import { AccesoService } from 'src/app/services/acceso.service';

@Component({
  selector: 'app-qr-publico',
  templateUrl: './qr-publico.page.html',
  styleUrls: ['./qr-publico.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle,
    CommonModule
  ]
})
export class QrPublicoPage implements OnInit {

  token!: string;
  loading = true;
  data: any = null;

  constructor(
    private route: ActivatedRoute,
    private accesoService: AccesoService
  ) {}

  // ======================================================
  // INICIO → obtener token desde /qr-publico/:token
  // ======================================================
  ngOnInit() {
    this.token = this.route.snapshot.paramMap.get('token')!;
    this.cargarInfoPublica();
  }

  // ======================================================
  // CARGA LA INFO PÚBLICA QUE DA EL BACKEND
  // ======================================================
  cargarInfoPublica() {
    this.accesoService.obtenerInfoPorToken(this.token).subscribe({
      next: (res: any) => {
        this.data = res;
        this.loading = false;
      },
      error: (err: any) => {
        console.error("Error público", err);
        this.loading = false;
        this.data = {
          error: true,
          message: err.error?.message || 'Acceso no válido o expirado'
        };
      }
    });
  }

  // ======================================================
  // ESTADO DEL ACCESO
  // ======================================================
  estadoTexto() {
    if (!this.data) return "";

    if (this.data.valid === false) return "Expirado o revocado";

    return "Vigente";
  }

  estadoColor() {
    if (!this.data) return '';

    if (this.data.valid === false) return 'expirado';

    return 'vigente';
  }
}
