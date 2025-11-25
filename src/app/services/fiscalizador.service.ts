import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FiscalizadorService {

  private base = `${environment.apiUrl}/fiscalizador`;

  constructor(private http: HttpClient) {}

  // 1) Escanear QR (token)
  scanToken(token: string): Observable<any> {
    return this.http.get(`${this.base}/scan/${token}/`);
  }

  // 2) Historial de fiscalizaciones de un vehículo
  historial(vehiculoId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/fiscalizaciones/${vehiculoId}/`);
  }

  // 3) Registrar fiscalización
  registrarFiscalizacion(token: string, data: any): Observable<any> {
    return this.http.post(`${this.base}/registrar/?token=${token}`, data);
  }

  // 4) URL PDF documento fiscalizador
  pdfUrl(docId: number): string {
    return `${this.base}/pdf/${docId}/`;
  }

  // 5) Historial general del fiscalizador  ⭐ FALTABA
  historialGeneral(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/historial/`);

  }

}
