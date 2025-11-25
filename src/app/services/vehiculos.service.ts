import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class VehiculosService {

  private apiUrl = 'http://127.0.0.1:8000/api/vehiculos';

  constructor(private http: HttpClient) {}

  listarVehiculos() {
    return this.http.get(`${this.apiUrl}/listar/`);
  }

  agregarVehiculo(data: any) {
    return this.http.post(`${this.apiUrl}/agregar/`, data);
  }

  verVehiculo(id: number) {
    return this.http.get(`${this.apiUrl}/${id}/`);
  }

  actualizarVehiculo(id: number, data: any) {
    return this.http.patch(`${this.apiUrl}/${id}/actualizar/`, data);
  }

  eliminarVehiculo(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}/eliminar/`);
  }

  verificarPatente(patente: string) {
    return this.http.get(`${this.apiUrl}/verificar/?patente=${patente}`);
  }
}
