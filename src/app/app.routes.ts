import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'app',
    loadComponent: () => import('./layouts/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // Comunes
      { path: 'dashboard',       loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'seguimiento',     loadComponent: () => import('./features/seguimiento/seguimiento.component').then(m => m.SeguimientoComponent) },
      { path: 'notificaciones',  loadComponent: () => import('./features/notificaciones/notificaciones.component').then(m => m.NotificacionesComponent) },

      // ADMINISTRADO
      { path: 'nuevo-tramite',   loadComponent: () => import('./features/expedientes/nuevo-tramite.component').then(m => m.NuevoTramiteComponent) },
      { path: 'mis-expedientes', loadComponent: () => import('./features/expedientes/mis-tramites.component').then(m => m.MisTramitesComponent) },

      // TD — Trámite Documentario
      { path: 'recepcion',       loadComponent: () => import('./features/expedientes/recepcion.component').then(m => m.RecepcionComponent) },

      // SDT — Sub-Dirección de Transporte
      { path: 'evaluacion',      loadComponent: () => import('./features/evaluacion-tecnica/evaluacion.component').then(m => m.EvaluacionComponent) },
      { path: 'vehiculos',       loadComponent: () => import('./features/vehiculos/vehiculos.component').then(m => m.VehiculosComponent) },

      // DCT — Dirección de Circulación y Transporte
      { path: 'vistos-buenos',   loadComponent: () => import('./features/resoluciones/vistos-buenos.component').then(m => m.VistosBuenosComponent) },

      // OAJ — Asesoría Jurídica
      { path: 'opinion-legal',   loadComponent: () => import('./features/resoluciones/opinion-legal.component').then(m => m.OpinionLegalComponent) },

      // DRTC — Director Regional
      { path: 'firma-digital',   loadComponent: () => import('./features/resoluciones/firma-digital.component').then(m => m.FirmaDigitalComponent) },
      { path: 'tuc',             loadComponent: () => import('./features/tuc/tuc.component').then(m => m.TucComponent) },

      // Módulos transversales (SDT, DCT, DRTC, ADMIN)
      { path: 'empresas',        loadComponent: () => import('./features/empresas/empresas.component').then(m => m.EmpresasComponent) },
      { path: 'pagos',           loadComponent: () => import('./features/pagos/pagos.component').then(m => m.PagosComponent) },
      { path: 'resoluciones',    loadComponent: () => import('./features/resoluciones/resoluciones-list.component').then(m => m.ResolucionesListComponent) },

      // ADMIN
      { path: 'admin/usuarios',         loadComponent: () => import('./features/admin/usuarios.component').then(m => m.UsuariosComponent) },
      { path: 'admin/rutas',            loadComponent: () => import('./features/admin/rutas-autorizadas.component').then(m => m.RutasAutorizadasComponent) },
      { path: 'admin/requisitos-tupa',  loadComponent: () => import('./features/admin/requisitos-tupa.component').then(m => m.RequisitosTupaComponent) },
      { path: 'admin/configuracion',    loadComponent: () => import('./features/admin/configuracion.component').then(m => m.ConfiguracionComponent) },
      { path: 'admin/auditoria',        loadComponent: () => import('./features/admin/auditoria.component').then(m => m.AuditoriaComponent) },

      // Alias de compatibilidad
      { path: 'auditoria', redirectTo: 'admin/auditoria', pathMatch: 'full' },
    ]
  },
  { path: '**', redirectTo: 'login' }
];
