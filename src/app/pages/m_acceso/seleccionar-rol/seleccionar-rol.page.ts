import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './seleccionar-rol.page.html',
  styleUrls: ['./seleccionar-rol.page.scss'],
})
export class SeleccionarRolPage {

  constructor(private router: Router) {}

  ngOnInit() {
    const rol = localStorage.getItem('rol_preseleccionado');

    if (rol === 'usuario') {
      this.router.navigate(['/login']);
      return;
    }

    if (rol === 'fiscalizador') {
      this.router.navigate(['/fiscalizador/login']);
      return;
    }
  }

  elegirRol(rol: string) {
    localStorage.setItem('rol_preseleccionado', rol);

    if (rol === 'usuario') {
      this.router.navigate(['/login']);
    } else {
      this.router.navigate(['/fiscalizador/login']);
    }
  }
}
