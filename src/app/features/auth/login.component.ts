import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Role } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        <div class="flex justify-center">
          <div class="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/30">
            <span class="text-white text-3xl font-black tracking-tighter">V</span>
          </div>
        </div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          DRTC <span class="text-sky-500">Puno</span>
        </h2>
        <p class="mt-2 text-center text-sm text-slate-500 font-medium uppercase tracking-widest">
          Plataforma de Habilitación Vehicular
        </p>
      </div>

      <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-3xl sm:px-10 border border-slate-100">
          
          <div class="mb-6">
            <h3 class="text-lg font-bold text-slate-900 text-center mb-1">Simulador de Acceso</h3>
            <p class="text-xs text-slate-500 text-center mb-6">Selecciona un rol para probar el sistema (Mock Login)</p>
          </div>

          <div class="space-y-3">
            @for (role of roles; track role.id) {
              <button 
                (click)="onLogin(role.id)"
                class="w-full flex items-center justify-between px-4 py-3 border border-slate-200 rounded-xl shadow-sm bg-white hover:bg-slate-50 hover:border-sky-300 transition-all group">
                <div class="flex items-center">
                  <div class="w-2 h-2 rounded-full mr-3" [ngClass]="role.color"></div>
                  <span class="text-sm font-semibold text-slate-700 group-hover:text-slate-900">{{ role.name }}</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-400 group-hover:text-sky-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            }
          </div>

          <div class="mt-8 pt-6 border-t border-slate-100">
            <p class="text-center text-xs text-slate-400">
              Uso exclusivo para la Dirección Regional de Transportes y Comunicaciones.
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  roles: { id: Role, name: string, color: string }[] = [
    { id: 'ADMINISTRADO', name: '1. Administrado (Externo)', color: 'bg-slate-400' },
    { id: 'TD', name: '2. Trámite Documentario (TD)', color: 'bg-blue-400' },
    { id: 'SDT', name: '3. Subdirección de Transportes (SDT)', color: 'bg-indigo-500' },
    { id: 'DCT', name: '4. Dir. Circulación Terrestre (DCT)', color: 'bg-violet-500' },
    { id: 'OAJ', name: '5. Asesoría Jurídica (OAJ)', color: 'bg-fuchsia-500' },
    { id: 'DRTC', name: '6. Director (DRTC)', color: 'bg-rose-500' },
    { id: 'ADMIN', name: '7. Administrador Sistema', color: 'bg-slate-900' }
  ];

  onLogin(role: Role) {
    this.authService.login(role);
    this.router.navigate(['/app/dashboard']);
  }
}
