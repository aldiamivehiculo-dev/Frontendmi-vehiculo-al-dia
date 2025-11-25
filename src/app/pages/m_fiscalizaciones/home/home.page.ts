import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule
  ]
})
export class HomePage {

  constructor(private router: Router) {}

  // ✔ Navegar al escáner
  irScanner() {
    this.router.navigate(['/fiscalizador/scan']);
  }

  // ✔ Navegar al historial
  irHistorial() {
    this.router.navigate(['/fiscalizador/historial']);
  }

  // ✔ Logout fiscalizador
  logout() {
    localStorage.clear();
    sessionStorage.clear();
    this.router.navigate(['/fiscalizador/login']);
  }
}
