import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { AdministradoDashboardComponent } from './administrado-dashboard.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AdministradoDashboardComponent],
  template: `
    @if (user()?.rol === 'ADMINISTRADO') {
      <app-administrado-dashboard></app-administrado-dashboard>
    } @else {
      <header class="mb-10 animate-fade-in-up">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">
          Bienvenido, {{ user()?.nombre }}
        </h2>
        <p class="text-slate-500 mt-1 text-lg">
          Panel principal de operaciones - Rol: <span class="font-bold text-sky-600">{{ user()?.rol }}</span>
        </p>
      </header>

      <!-- KPI CARDS MOCK -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up delay-100">
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md hover:border-sky-200 transition-all group">
          <div class="flex justify-between items-start">
            <p class="text-slate-500 text-sm font-bold uppercase tracking-wider">Expedientes Pendientes</p>
            <div class="p-2 bg-slate-50 rounded-lg group-hover:bg-sky-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400 group-hover:text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <h3 class="text-4xl font-black mt-2 text-slate-900">124</h3>
          <p class="text-xs text-emerald-500 font-medium mt-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            12% desde ayer
          </p>
        </div>

        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md hover:border-amber-200 transition-all group">
          <div class="flex justify-between items-start">
            <p class="text-slate-500 text-sm font-bold uppercase tracking-wider">En Evaluación</p>
            <div class="p-2 bg-slate-50 rounded-lg group-hover:bg-amber-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400 group-hover:text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 class="text-4xl font-black mt-2 text-amber-500">42</h3>
          <p class="text-xs text-slate-400 font-medium mt-2">En área técnica (SDT)</p>
        </div>

        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md hover:border-emerald-200 transition-all group">
          <div class="flex justify-between items-start">
            <p class="text-slate-500 text-sm font-bold uppercase tracking-wider">TUC Emitidas</p>
            <div class="p-2 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400 group-hover:text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 class="text-4xl font-black mt-2 text-emerald-500">856</h3>
          <p class="text-xs text-emerald-500 font-medium mt-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            +5 esta semana
          </p>
        </div>
      </div>

      <!-- TABLA RECIENTE MOCK -->
      <div class="mt-10 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden animate-fade-in-up delay-200">
        <div class="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <h3 class="text-lg font-bold text-slate-800">Trámites Recientes</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Expediente</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Empresa</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Tipo Trámite</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Estado</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Fecha</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">HV-2026-000245</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">Transportes El Rápido S.A.</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">Sustitución</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-emerald-100 text-emerald-700">Completado</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">Hoy 10:30 AM</td>
              </tr>
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">HV-2026-000246</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">Turismo Puno SRL</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">Incremento</td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-amber-100 text-amber-700">En SDT</span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">Ayer 15:45 PM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    }
  `,
  styles: [`
    .animate-fade-in-up {
      animation: fadeInUp 0.5s ease-out forwards;
      opacity: 0;
      transform: translateY(10px);
    }
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    @keyframes fadeInUp {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class DashboardComponent {
  private authService = inject(AuthService);
  user = this.authService.currentUser;
}
