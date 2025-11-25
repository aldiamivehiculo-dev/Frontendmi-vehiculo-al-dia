import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AccesoService {

  // BASE CORRECTA -> TODAS LAS RUTAS DEL BACKEND EMPIEZAN EN /api/accesos
  private base = `${environment.apiUrl}/api/accesos`;

  constructor(private http: HttpClient) {}

  // ============================
  // GENERAR QR
  // POST /api/accesos/qr/
  // ============================
  generarQR(data: any): Observable<any> {
    return this.http.post(`${this.base}/qr/`, data);
  }

  // ============================
  // LISTAR ACCESOS
  // GET /api/accesos/
  // ============================
  listarAccesos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/`);
  }

  // ============================
  // REVOCAR ACCESO
  // PATCH /api/accesos/revocar/<uuid>/
  // ============================
  revocar(uuid: string): Observable<any> {
    return this.http.patch(`${this.base}/revocar/${uuid}/`, {});
  }

  // ============================
  // OBTENER LOGS
  // GET /api/accesos/logs/<uuid>/
  // ============================
  obtenerLogs(uuid: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/logs/${uuid}/`);
  }

  // ============================
  // INFO PÚBLICA POR TOKEN
  // GET /api/accesos/info/<token>/
  // ============================
  obtenerInfoPorToken(token: string): Observable<any> {
    return this.http.get(`${this.base}/info/${token}/`);
  }

  // ============================
  // DETALLE DE ACCESO
  // GET /api/accesos/detalle/<uuid>/
  // ============================
  obtenerAcceso(token: string) {
    return this.http.get(`${this.base}/detalle/${token}/`);
  }

  // ============================
  // DESCARGA DE DOCUMENTOS
  // GET /api/accesos/file/<token>/<doc_id>/
  // ============================
  descargarDocumento(token: string, doc_id: number): string {
    return `${this.base}/file/${token}/${doc_id}/`;
  }
}
