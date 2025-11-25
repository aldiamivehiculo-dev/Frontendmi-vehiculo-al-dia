import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';

import { AccesoService } from 'src/app/services/acceso.service';

@Component({
  selector: 'app-accesos-lista',
  templateUrl: './accesos-lista.page.html',
  styleUrls: ['./accesos-lista.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonButton, CommonModule,
    RouterModule   // ⭐ IMPORTANTE ⭐
  ]
})
export class AccesosListaPage implements OnInit {

  accesos: any[] = [];
  loading = true;

  constructor(private accesoService: AccesoService) {}

  ngOnInit() {
    this.cargarAccesos();
  }

  cargarAccesos() {
    this.accesoService.listarAccesos().subscribe(
      (res: any[]) => {
        this.accesos = res;
        this.loading = false;
      },
      (err) => {
        console.error(err);
        this.loading = false;
      }
    );
  }

  esVigente(item: any) {
    if (item.is_revoked) return 'revocado';

    const exp = new Date(item.expires_at).getTime();
    const ahora = new Date().getTime();

    return ahora < exp ? 'vigente' : 'expirado';
  }

  revocar(item: any) {
    if (!confirm("¿Seguro que deseas revocar este acceso?")) return;

    this.accesoService.revocar(item.id).subscribe(
      () => {
        alert("Acceso revocado");
        this.cargarAccesos();
      },
      (err) => {
        console.error(err);
        alert("Error al revocar");
      }
    );
  }
}
