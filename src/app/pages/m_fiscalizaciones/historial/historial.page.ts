import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

import { FiscalizadorService } from 'src/app/services/fiscalizador.service';

@Component({
  selector: 'app-historial',
  standalone: true,
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  imports: [
    IonicModule,
    CommonModule
  ]
})
export class HistorialPage implements OnInit {

  historial: any[] = [];
  cargando = true;
  errorMsg: string | null = null;

  constructor(
    private fiscalizadorService: FiscalizadorService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarHistorial();
  }

  // ======================================================
  // 🔵 CARGAR HISTORIAL DEL FISCALIZADOR
  // ======================================================
  cargarHistorial() {
    this.cargando = true;
    this.errorMsg = null;

    this.fiscalizadorService.historialGeneral().subscribe({
      next: (res: any[]) => {
        this.cargando = false;
        this.historial = res || [];
      },
      error: (err) => {
        console.error('❌ Error cargando historial:', err);
        this.cargando = false;
        this.errorMsg = 'No se pudo cargar el historial';
      }
    });
  }

  // ======================================================
  // 🔵 BOTÓN VOLVER
  // ======================================================
  volver() {
    this.router.navigate(['/fiscalizador/home']);
  }
}
