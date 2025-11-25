import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { 
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButton
} from '@ionic/angular/standalone';

import { AccesoService } from 'src/app/services/acceso.service';

@Component({
  selector: 'app-ver-qr',
  templateUrl: './ver-qr.page.html',
  styleUrls: ['./ver-qr.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButton,
    CommonModule
  ]
})
export class VerQrPage implements OnInit {

  uuid!: string;
  loading = true;
  acceso: any = null;

  constructor(
    private route: ActivatedRoute,
    private accesoService: AccesoService
  ) {}

  ngOnInit() {
    this.uuid = this.route.snapshot.paramMap.get('uuid')!;
    this.cargarAcceso();
  }

  cargarAcceso() {
    this.accesoService.obtenerAcceso(this.uuid).subscribe({
      next: (res) => {
        this.acceso = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert("Error al cargar el acceso.");
      }
    });
  }

  estadoTexto() {
    if (!this.acceso) return "";

    if (this.acceso.is_revoked) return "Revocado";

    const exp = new Date(this.acceso.expires_at).getTime();
    const now = Date.now();

    return now < exp ? "Vigente" : "Expirado";
  }

  estadoColor() {
    if (!this.acceso) return '';

    if (this.acceso.is_revoked) return 'revocado';

    return Date.now() < new Date(this.acceso.expires_at).getTime()
      ? 'vigente'
      : 'expirado';
  }
}
