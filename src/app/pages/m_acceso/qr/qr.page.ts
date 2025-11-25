import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem,IonLabel,IonSelect,IonSelectOption,IonInput,IonToggle,IonButton} 
from '@ionic/angular/standalone';
import { ActivatedRoute } from '@angular/router';
import { AccesoService } from 'src/app/services/acceso.service';
import { VehiculosService } from 'src/app/services/vehiculos.service';

@Component({
  selector: 'app-qr',
  templateUrl: './qr.page.html',
  styleUrls: ['./qr.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonItem, IonLabel, IonSelect, IonSelectOption,
    IonInput, IonToggle, IonButton,
    CommonModule, FormsModule
  ]
})
export class QrPage implements OnInit {

  vehiculos: any[] = [];
  vehiculoSeleccionado: number | null = null;

  hours = 1;
  is_prestamo = false;
  receptor_nombre = '';
  receptor_rut = '';

  qrGenerado: any = null;
  loading = false;

  constructor(
    private qrService: AccesoService,
    private vehiculosService: VehiculosService,
    private route: ActivatedRoute
  ) {}

  // ======================================================
  // INICIO DEL COMPONENTE
  // ======================================================
  ngOnInit() {
    this.cargarVehiculos();

    // SI VIENE viewQR → cargar QR PREVIO
    this.route.queryParams.subscribe(params => {
      const id = params['viewQR'];
      if (id) {
        this.cargarQRExistente(id);
      }
    });
  }

  // ======================================================
  // CARGAR VEHÍCULOS DEL USUARIO
  // ======================================================
  cargarVehiculos() {
    this.vehiculosService.listarVehiculos().subscribe(
      (res: any) => {
        this.vehiculos = Array.isArray(res) ? res : res.data || res.results || [];
      },
      (err: any) => {
        console.error('Error listando vehículos: ', err);
      }
    );
  }

  // ======================================================
  // GENERAR QR NUEVO
  // ======================================================
  generarQR() {
    if (!this.vehiculoSeleccionado) {
      alert('Selecciona un vehículo');
      return;
    }

    this.loading = true;

    const data: any = {
      vehiculo_id: this.vehiculoSeleccionado,
      hours: this.hours,
      is_prestamo: this.is_prestamo
    };

    if (this.is_prestamo) {
      data.receptor_nombre = this.receptor_nombre;
      data.receptor_rut = this.receptor_rut;
    }

    this.qrService.generarQR(data).subscribe(
      (resp: any) => {
        this.loading = false;
        this.qrGenerado = resp;
      },
      (err: any) => {
        this.loading = false;
        console.error(err);
        alert(err.error?.error || 'Error generando QR');
      }
    );
  }

  // ======================================================
  // CARGAR QR ANTIGUO (VENIMOS DESDE accesos-lista)
  // ======================================================
  cargarQRExistente(uuid: string) {
    this.loading = true;

    this.qrService.listarAccesos().subscribe(
      (lista: any[]) => {
        const item = lista.find(x => x.id === uuid);

        if (!item) {
          this.loading = false;
          alert("Este acceso ya no existe o fue eliminado.");
          return;
        }

        // Armamos la estructura base
        this.qrGenerado = {
          token: item.token,
          expires_at: item.expires_at,
          is_prestamo: item.is_prestamo,
          receptor_nombre: item.receptor_nombre,
          receptor_rut: item.receptor_rut,
          share_url: `${this.qrService['base']}/info/${item.token}/`,
          qr_base64: null
        };

        // Recreamos la imagen QR
        this.qrService.generarQR({
          vehiculo_id: item.vehiculo,
          hours: 1, 
          is_prestamo: item.is_prestamo
        }).subscribe(
          (resp: any) => {
            this.qrGenerado.qr_base64 = resp.qr_base64;
            this.loading = false;
          },
          () => {
            this.loading = false;
          }
        );
      },
      () => {
        this.loading = false;
        alert("Error cargando QR existente.");
      }
    );
  }

  // ======================================================
  // COPIAR LINK AL PORTAPAPELES
  // ======================================================
  copiar(texto: string) {
    navigator.clipboard.writeText(texto);
    alert("Enlace copiado al portapapeles");
  }

  // ======================================================
  // COMPARTIR (MOVIL), COPIAR (PC)
  // ======================================================
  compartir() {
    const url = this.qrGenerado?.share_url;

    if (!url) {
      alert("No hay enlace para compartir");
      return;
    }

    // Web Share API
    if (navigator.share) {
      navigator.share({
        title: "Acceso temporal al vehículo",
        text: "Usa este enlace para acceder al QR",
        url: url,
      }).catch((err) => console.log("Error al compartir:", err));
    } else {
      // PC
      this.copiar(url);
    }
  }

}
