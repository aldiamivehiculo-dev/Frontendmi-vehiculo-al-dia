import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scan-resultado',
  templateUrl: './scan-resultado.page.html',
  styleUrls: ['./scan-resultado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ScanResultadoPage implements OnInit {

  token!: string;
  cargando = true;
  data: any = null;
  error = '';

  private apiUrl = environment.apiUrl;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.token = this.route.snapshot.paramMap.get('token')!;
    this.obtenerDatos();
  }

  obtenerDatos() {
    this.cargando = true;

    this.http.get(`${this.apiUrl}/fiscalizador/scan/${this.token}/`).subscribe({
      next: (res: any) => {
        this.cargando = false;
        this.data = res;

        // Registrar fiscalización automáticamente
        this.http.post(`${this.apiUrl}/fiscalizador/registrar/`, {
          token: this.token,
          vehiculo: this.data.vehiculo.id,
          advertencias: this.data.advertencias
        }).subscribe({
          next: reg => console.log("Fiscalización registrada:", reg),
          error: err => console.log("Error registrando fiscalización:", err)
        });
      },
      error: err => {
        this.cargando = false;
        this.error = 'Token inválido o expirado.';
      }
    });
  }

  verPDF(docId: number) {
    const url = `${this.apiUrl}/fiscalizador/pdf/${docId}/`;
    window.open(url, '_blank');
  }

  volver() {
    this.router.navigate(['/fiscalizador/home']);
  }
}
