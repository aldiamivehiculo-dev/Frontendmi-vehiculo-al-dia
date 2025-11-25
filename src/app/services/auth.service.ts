import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage-angular';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = environment.apiUrl + '/usuarios';
  private _storage: Storage | null = null;

  constructor(
    private http: HttpClient,
    private storage: Storage
  ) {
    this.initStorage();
  }

  async initStorage() {
    this._storage = await this.storage.create();
  }

  // --------------------------------------
  // LOGIN
  // --------------------------------------
  login(email: string, password: string) {
    return this.http.post(`${this.baseUrl}/login/`, { email, password });
  }

  // --------------------------------------
  // GUARDAR TOKEN
  // --------------------------------------
  async saveToken(access: string, refresh: string) {
    await this._storage?.set('access', access);
    await this._storage?.set('refresh', refresh);
  }

  // --------------------------------------
  // OBTENER TOKEN
  // --------------------------------------
  async getToken(): Promise<string | null> {
    return await this._storage?.get('access') || null;
  }

  // --------------------------------------
  // ELIMINAR TOKEN
  // --------------------------------------
  async logout() {
    await this._storage?.remove('access');
    await this._storage?.remove('refresh');
  }
}
