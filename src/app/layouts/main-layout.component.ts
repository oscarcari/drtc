import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="flex h-screen bg-slate-50 font-sans antialiased text-slate-900 overflow-hidden">

      <!-- SIDEBAR -->
      <aside class="w-72 bg-[#0F172A] flex flex-col shadow-2xl transition-all duration-300 z-20">

        <!-- LOGO -->
        <div class="p-8 flex-shrink-0">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center shadow-md shadow-sky-500/20">
              <span class="text-white font-bold tracking-tighter">V</span>
            </div>
            <h1 class="text-xl font-bold text-white tracking-tight">DRTC <span class="text-sky-400">Puno</span></h1>
          </div>
          <p class="text-slate-400 text-xs mt-2 uppercase tracking-widest font-semibold">Habilitación Vehicular</p>
        </div>

        <!-- NAVIGATION -->
        <nav class="flex-1 px-4 space-y-1 mt-1 overflow-y-auto custom-scrollbar pb-4">

          <!-- ═══ DASHBOARD ═══ -->
          @if (hasAccess(['TD', 'SDT', 'DCT', 'OAJ', 'DRTC', 'ADMIN'])) {
            <a routerLink="/app/dashboard" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" [routerLinkActiveOptions]="{exact:true}"
              class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              <span>Dashboard</span>
            </a>
          }

          <!-- ═══ ADMINISTRADO ═══ -->
          @if (hasAccess(['ADMINISTRADO'])) {
            <div class="section-label">Mi Portal</div>

            <a routerLink="/app/dashboard" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" [routerLinkActiveOptions]="{exact:true}" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              <span>Inicio</span>
            </a>
            <a routerLink="/app/nuevo-tramite" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
              <span>Nuevo Trámite</span>
            </a>
            <a routerLink="/app/mis-expedientes" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              <span>Mis Expedientes</span>
            </a>
            <a routerLink="/app/notificaciones" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span>Notificaciones</span>
            </a>
          }

          <!-- ═══ TD — TRÁMITE DOCUMENTARIO ═══ -->
          @if (hasAccess(['TD'])) {
            <div class="section-label">Trámite Documentario</div>
            <a routerLink="/app/recepcion" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
              <span>Recepción Expedientes</span>
            </a>
          }

          <!-- ═══ SDT — SUB-DIRECCIÓN ═══ -->
          @if (hasAccess(['SDT'])) {
            <div class="section-label">Sub-Dirección de Transporte</div>
            <a routerLink="/app/evaluacion" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
              <span>Evaluación Técnica</span>
            </a>
            <a routerLink="/app/vehiculos" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
              <span>Vehículos</span>
            </a>
          }

          <!-- ═══ DCT ═══ -->
          @if (hasAccess(['DCT'])) {
            <div class="section-label">Dir. Circulación y Transporte</div>
            <a routerLink="/app/vistos-buenos" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>Vistos Buenos</span>
            </a>
          }

          <!-- ═══ OAJ ═══ -->
          @if (hasAccess(['OAJ'])) {
            <div class="section-label">Asesoría Jurídica</div>
            <a routerLink="/app/opinion-legal" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
              <span>Opinión Legal</span>
            </a>
          }

          <!-- ═══ DRTC — DIRECTOR ═══ -->
          @if (hasAccess(['DRTC'])) {
            <div class="section-label">Dirección Regional</div>
            <a routerLink="/app/firma-digital" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              <span>Firma de Resoluciones</span>
            </a>
            <a routerLink="/app/tuc" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
              <span>Emisión de TUC</span>
            </a>
          }

          <!-- ═══ TRANSVERSALES (SDT, DCT, DRTC, ADMIN) ═══ -->
          @if (hasAccess(['SDT', 'DCT', 'DRTC', 'ADMIN'])) {
            <div class="section-label">Registros Generales</div>
            <a routerLink="/app/empresas" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              <span>Empresas</span>
            </a>
            <a routerLink="/app/pagos" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              <span>Pagos TUPA</span>
            </a>
            <a routerLink="/app/resoluciones" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              <span>Resoluciones Emitidas</span>
            </a>
          }

          <!-- ═══ SEGUIMIENTO (todos) ═══ -->
          <div class="section-label">Seguimiento</div>
          <a routerLink="/app/seguimiento" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
            <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            <span>Seguimiento</span>
          </a>
          @if (hasAccess(['TD', 'SDT', 'DCT', 'OAJ', 'DRTC', 'ADMIN'])) {
            <a routerLink="/app/notificaciones" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span>Notificaciones</span>
            </a>
          }

          <!-- ═══ ADMINISTRACIÓN ═══ -->
          @if (hasAccess(['ADMIN'])) {
            <div class="section-label mt-4">Administración</div>
            <a routerLink="/app/admin/usuarios" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              <span>Usuarios</span>
            </a>
            <a routerLink="/app/admin/rutas" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              <span>Rutas Autorizadas</span>
            </a>
            <a routerLink="/app/admin/requisitos-tupa" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
              <span>Requisitos TUPA</span>
            </a>
            <a routerLink="/app/admin/configuracion" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>Configuración</span>
            </a>
            <a routerLink="/app/admin/auditoria" routerLinkActive="!bg-sky-500/10 !text-sky-400 border-l-4 !border-sky-500" class="nav-link">
              <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <span>Auditoría</span>
            </a>
          }

        </nav>

        <!-- USER FOOTER -->
        <div class="p-5 border-t border-white/5 flex-shrink-0">
          <div class="flex items-center justify-between p-2 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
            <div class="flex items-center space-x-3 overflow-hidden">
              <div class="flex-shrink-0 w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center text-white border border-sky-500/50 text-sm font-bold">
                {{ user()?.avatarInitials }}
              </div>
              <div class="overflow-hidden">
                <p class="text-sm font-semibold text-white truncate">{{ user()?.nombre }}</p>
                <p class="text-xs text-slate-400 truncate">{{ user()?.oficina }}</p>
              </div>
            </div>
            <button (click)="logout()" class="p-2 text-slate-400 hover:text-rose-400 transition-colors flex-shrink-0" title="Cerrar Sesión">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="flex-1 overflow-y-auto relative">
        <div class="max-w-7xl mx-auto p-10 pb-20">
          <router-outlet></router-outlet>
        </div>
      </main>

    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #334155; border-radius: 10px; }

    .nav-link {
      display: flex;
      align-items: center;
      column-gap: 0.75rem;
      color: #94a3b8;
      padding: 0.625rem 0.75rem;
      border-radius: 0.75rem;
      transition: all 0.15s;
      border-left: 4px solid transparent;
      font-size: 0.875rem;
      font-weight: 500;
    }
    .nav-link:hover { background-color: rgba(255,255,255,0.05); color: #f1f5f9; }
    .nav-icon { width: 1.125rem; height: 1.125rem; flex-shrink: 0; }

    .section-label {
      padding: 1rem 0.75rem 0.375rem;
      font-size: 0.65rem;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
  `]
})
export class MainLayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  user = this.authService.currentUser;

  hasAccess(rolesAllowed: string[]): boolean {
    const rol = this.user()?.rol;
    if (!rol) return false;
    return rolesAllowed.includes(rol);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
