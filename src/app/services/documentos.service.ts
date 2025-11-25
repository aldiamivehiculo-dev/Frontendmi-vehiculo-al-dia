import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocumentosService {

  private api = 'http://localhost:8000/api/documentos';

  constructor(private http: HttpClient) {}

  subirDocumento(data: FormData): Observable<any> {
    return this.http.post(`${this.api}/agregar/`, data);
  }

  getActivos(vehiculoId: number): Observable<any> {
    return this.http.get(`${this.api}/activos/?vehiculo=${vehiculoId}`);
  }

  getDocumento(id: number): Observable<any> {
    return this.http.get(`${this.api}/${id}/`);
  }

  eliminarDocumento(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}/eliminar/`);
  }
}
