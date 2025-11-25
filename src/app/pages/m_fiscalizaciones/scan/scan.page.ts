import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';

@Component({
  standalone: true,
  selector: 'app-scan',
  templateUrl: './scan.page.html',
  styleUrls: ['./scan.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class ScanPage {

  mensaje: string = '';

  constructor(private router: Router) {}

  async startScan() {
    this.mensaje = '';

    // 1) Verificar si hay cámara
    const hasPermission = await BarcodeScanner.requestPermissions();
    if (!hasPermission.camera) {
      this.mensaje = "Permiso de cámara denegado.";
      return;
    }

    // 2) Iniciar escaneo
    const result = await BarcodeScanner.scan();

    if (result?.barcodes?.length > 0) {
      const token = result.barcodes[0].rawValue;

      console.log("TOKEN ESCANEADO:", token);

      // 3) Navegación al resultado
      this.router.navigate(['/fiscalizador/scan-resultado', token]);

    } else {
      this.mensaje = "No se detectó un QR válido.";
    }
  }
}
