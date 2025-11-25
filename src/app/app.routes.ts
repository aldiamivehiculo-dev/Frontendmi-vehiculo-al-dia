import { Routes } from '@angular/router';

export const routes: Routes = [

  // ============================
  // RUTA INICIAL
  // ============================
  {
    path: '',
    redirectTo: 'seleccionar-rol',
    pathMatch: 'full'
  },

  // ============================
  // SELECTOR DE ROL
  // ============================
  {
    path: 'seleccionar-rol',
    loadComponent: () =>
      import('./pages/m_acceso/seleccionar-rol/seleccionar-rol.page')
        .then(m => m.SeleccionarRolPage)
  },

  // ============================
  // LOGIN / REGISTRO (USUARIO)
  // ============================
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/m_usuarios/login/login.page')
        .then(m => m.LoginPage)
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./pages/m_usuarios/registro/registro.page')
        .then(m => m.RegistroPage)
  },

  // ============================
  // TABS DEL USUARIO (HOME)
  // ============================
  {
    path: 'tabs',
    loadComponent: () =>
      import('./pages/tabs/tabs.page')
        .then(m => m.TabsPage),

    children: [

      // HOME
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home/home.page')
            .then(m => m.HomePage)
      },

      // VEHÍCULOS
      {
        path: 'vehiculos',
        loadComponent: () =>
          import('./pages/m_vehiculo/vehiculos/vehiculos.page')
            .then(m => m.VehiculosPage)
      },
      {
        path: 'vehiculo-agregar',
        loadComponent: () =>
          import('./pages/m_vehiculo/vehiculo-agregar/vehiculo-agregar.page')
            .then(m => m.VehiculoAgregarPage)
      },
      {
        path: 'vehiculo/:id',
        loadComponent: () =>
          import('./pages/m_vehiculo/vehiculo-detalle/vehiculo-detalle.page')
            .then(m => m.VehiculoDetallePage)
      },

      // DOCUMENTOS
      {
        path: 'documento-subir',
        loadComponent: () =>
          import('./pages/m_documentos/documento-subir/documento-subir.page')
            .then(m => m.DocumentoSubirPage)
      },
      {
        path: 'documentos-lista/:vehiculoId',
        loadComponent: () =>
          import('./pages/m_documentos/documentos-lista/documentos-lista.page')
            .then(m => m.DocumentosListaPage)
      },

      // MANTENIMIENTOS
      {
        path: 'mantenimientos/listar/:vehiculoId',
        loadComponent: () =>
          import('./pages/m_mantenimiento/listar/listar.page')
            .then(m => m.ListarPage)
      },
      {
        path: 'mantenimientos/agregar/:vehiculoId',
        loadComponent: () =>
          import('./pages/m_mantenimiento/agregar/agregar.page')
            .then(m => m.AgregarPage)
      },
      {
        path: 'mantenimientos/editar/:id/:vehiculoId',
        loadComponent: () =>
          import('./pages/m_mantenimiento/editar/editar.page')
            .then(m => m.EditarPage)
      },

      // ACCESOS / QR
      {
        path: 'qr',
        loadComponent: () =>
          import('./pages/m_acceso/qr/qr.page')
            .then(m => m.QrPage)
      },
      {
        path: 'accesos-lista',
        loadComponent: () =>
          import('./pages/m_acceso/accesos-lista/accesos-lista.page')
            .then(m => m.AccesosListaPage)
      },
      {
        path: 'acceso-ver/:uuid',
        loadComponent: () =>
          import('./pages/m_acceso/ver-qr/ver-qr.page')
            .then(m => m.VerQrPage)
      },

      // TALLERES
      {
        path: 'talleres',
        loadComponent: () =>
          import('./pages/m_talleres/lista/lista.page')
            .then(m => m.ListaPage)
      },

      // DEFAULT TAB
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },

  // ===============================
  // QR PÚBLICO
  // ===============================
  {
    path: 'qr-publico/:token',
    loadComponent: () =>
      import('./pages/m_acceso/qr-publico/qr-publico.page')
        .then(m => m.QrPublicoPage)
  },

  // ===============================
  // MÓDULO FISCALIZADOR
  // ===============================
  {
    path: 'fiscalizador',
    children: [

      // LOGIN FISCALIZADOR
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/m_fiscalizaciones/login/login.page')
            .then(m => m.LoginPage)
      },

      // HOME FISCALIZADOR
      {
        path: 'home',
        loadComponent: () =>
          import('./pages/m_fiscalizaciones/home/home.page')
            .then(m => m.HomePage)
      },

      // ESCANEO QR
      {
        path: 'scan',
        loadComponent: () =>
          import('./pages/m_fiscalizaciones/scan/scan.page')
            .then(m => m.ScanPage)
      },

      // RESULTADO ESCANEO
      {
        path: 'scan-resultado/:token',
        loadComponent: () =>
          import('./pages/m_fiscalizaciones/scan-resultado/scan-resultado.page')
            .then(m => m.ScanResultadoPage)
      },

      // HISTORIAL
      {
        path: 'historial',
        loadComponent: () =>
          import('./pages/m_fiscalizaciones/historial/historial.page')
            .then(m => m.HistorialPage)
      }
    ]
  }
];
