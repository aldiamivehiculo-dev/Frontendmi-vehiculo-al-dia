import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MMantenimientoService {

  private http = inject(HttpClient);
  private baseUrl = environment.apiUrl + '/mantenimiento';

  // ============================
  // LISTAR MANTENIMIENTOS
  // ============================
  listarMantenimientos(vehiculoId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/listar/?vehiculo=${vehiculoId}`);
  }

  // ============================
  // REGISTRAR MANTENIMIENTO
  // ============================
  registrarMantenimiento(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/registrar/`, data);
  }

  // ============================
  // EDITAR MANTENIMIENTO
  // ============================
  actualizarMantenimiento(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar/${id}/`, data);
  }

  // ============================
  // ELIMINAR MANTENIMIENTO
  // ============================
  eliminarMantenimiento(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/eliminar/${id}/`);
  }
}
