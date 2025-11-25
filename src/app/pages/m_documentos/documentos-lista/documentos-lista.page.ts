import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { Storage } from '@ionic/storage-angular';

@Component({
  standalone: true,
  selector: 'app-documentos-lista',
  templateUrl: './documentos-lista.page.html',
  styleUrls: ['./documentos-lista.page.scss'],
  imports: [IonicModule, CommonModule],
  providers: [InAppBrowser]
})
export class DocumentosListaPage implements OnInit {

  vehiculoId!: number;
  documentos: any = { pc: null, so: null, rt: null };
  patente: string = '';

  today = new Date().toISOString().split('T')[0];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private iab: InAppBrowser,
    private storage: Storage
  ) {
    this.storage.create();
  }

  ngOnInit() {
    this.vehiculoId = Number(this.route.snapshot.paramMap.get('vehiculoId'));
    this.cargarDocumentos();
  }

  cargarDocumentos() {
    this.http
      .get<any>(`http://localhost:8000/api/documentos/estado/${this.vehiculoId}/`)
      .subscribe(res => {
        this.documentos = res.documentos;
        this.patente = res.patente;
      });
  }

  subirNuevo(tipo: string) {
    this.router.navigate(['/tabs/documento-subir'], { 
      queryParams: { vehiculo: this.vehiculoId, tipo }
    });
  }

  // 🟣 FUNCIÓN FINAL PARA VER PDF
  async abrirDocumento(docId: number) {
    const token = await this.storage.get('access');

    if (!token) {
      alert("Sesión expirada. Inicia sesión nuevamente.");
      return;
    }

    const url = `http://localhost:8000/api/documentos/${docId}/descargar/?token=${token}`;

    // 👉 Para navegador (funciona perfecto)
    window.open(url, '_blank');
    // this.iab.create(url, '_system');
  }
}
