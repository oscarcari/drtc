import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-administrado-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="animate-fade-in-up">
      <header class="mb-10">
        <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">
          Bienvenido, {{ user()?.nombre }}
        </h2>
        <p class="text-slate-500 mt-1 text-lg">
          Panel principal de operaciones - Rol: <span class="font-bold text-sky-600">Administrado</span>
        </p>
      </header>

      <!-- Accesos Rápidos -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 animate-fade-in-up delay-100">
        <a routerLink="/app/nuevo-tramite" class="bg-gradient-to-r from-sky-500 to-indigo-600 p-6 rounded-3xl shadow-md shadow-sky-500/20 text-white hover:shadow-lg hover:shadow-sky-500/40 transition-all group relative overflow-hidden flex items-center justify-between">
          <div class="absolute inset-0 bg-white/10 w-0 group-hover:w-full transition-all duration-300 ease-out"></div>
          <div class="relative z-10">
            <h3 class="text-2xl font-bold mb-1">Iniciar Nueva Habilitación</h3>
            <p class="text-sky-100 text-sm">Incremento o Sustitución Vehicular</p>
          </div>
          <div class="relative z-10 bg-white/20 p-4 rounded-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </a>

        <button class="bg-white border-2 border-slate-200 p-6 rounded-3xl text-slate-700 hover:border-emerald-400 hover:text-emerald-600 transition-all group flex items-center justify-between shadow-sm hover:shadow-md hover:shadow-emerald-500/10">
          <div>
            <h3 class="text-2xl font-bold mb-1">Descargar TUCs Vigentes</h3>
            <p class="text-slate-500 text-sm">Tarjetas Únicas de Circulación aprobadas</p>
          </div>
          <div class="bg-slate-50 p-4 rounded-2xl group-hover:bg-emerald-50 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
        </button>
      </div>

      <!-- KPI CARDS PERSONALES -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 animate-fade-in-up delay-200 mb-10">
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p class="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Total Trámites</p>
          <h3 class="text-4xl font-black text-slate-900">12</h3>
        </div>
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p class="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">En Proceso</p>
          <h3 class="text-4xl font-black text-amber-500">3</h3>
          <p class="text-xs text-slate-400 font-medium mt-2">Circulando en oficinas</p>
        </div>
        <div class="bg-rose-50 p-6 rounded-3xl shadow-sm border border-rose-100">
          <p class="text-rose-600 text-xs font-bold uppercase tracking-wider mb-2">Observados</p>
          <h3 class="text-4xl font-black text-rose-600">1</h3>
          <p class="text-xs text-rose-500 font-medium mt-2 flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
             Requiere tu acción
          </p>
        </div>
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p class="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Finalizados</p>
          <h3 class="text-4xl font-black text-emerald-500">8</h3>
          <p class="text-xs text-emerald-500 font-medium mt-2">TUC Emitida</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up delay-300">
        
        <!-- Gráfico de Estado (Simulado con Tailwind) -->
        <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:col-span-1 flex flex-col justify-center items-center">
           <h3 class="text-lg font-bold text-slate-800 self-start mb-6 w-full border-b border-slate-100 pb-4">Distribución de Trámites</h3>
           
           <div class="relative w-48 h-48 rounded-full flex items-center justify-center bg-slate-50"
                style="background: conic-gradient(#10b981 0% 66%, #f59e0b 66% 91%, #e11d48 91% 100%);">
              <!-- Centro blanco para hacerlo tipo Donut -->
              <div class="absolute w-36 h-36 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                 <span class="text-3xl font-black text-slate-800">12</span>
                 <span class="text-xs text-slate-400 font-bold uppercase">Total</span>
              </div>
           </div>
           
           <div class="w-full mt-8 space-y-3">
              <div class="flex items-center justify-between text-sm">
                 <div class="flex items-center"><span class="w-3 h-3 rounded-full bg-emerald-500 mr-2"></span> <span class="text-slate-600 font-medium">Finalizados</span></div>
                 <span class="font-bold text-slate-900">8</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                 <div class="flex items-center"><span class="w-3 h-3 rounded-full bg-amber-500 mr-2"></span> <span class="text-slate-600 font-medium">En Proceso</span></div>
                 <span class="font-bold text-slate-900">3</span>
              </div>
              <div class="flex items-center justify-between text-sm">
                 <div class="flex items-center"><span class="w-3 h-3 rounded-full bg-rose-500 mr-2"></span> <span class="text-slate-600 font-medium">Observados</span></div>
                 <span class="font-bold text-slate-900">1</span>
              </div>
           </div>
        </div>

        <!-- Notificaciones Recientes -->
        <div class="bg-white rounded-3xl shadow-sm border border-slate-100 md:col-span-2 flex flex-col">
          <div class="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center rounded-t-3xl">
            <h3 class="text-lg font-bold text-slate-800 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              Notificaciones Recientes
            </h3>
            <a routerLink="/app/notificaciones" class="text-sm font-bold text-sky-600 hover:text-sky-700">Ver todas</a>
          </div>
          
          <div class="flex-1 p-6">
            <ul class="space-y-6">
              <li class="flex items-start">
                <div class="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-emerald-500 mr-4"></div>
                <div>
                  <p class="text-sm font-semibold text-slate-900">Su expediente HV-002 ha pasado a Firma Digital</p>
                  <p class="text-xs text-slate-500 mt-1">Hoy 10:30 AM</p>
                </div>
              </li>
              <li class="flex items-start">
                <div class="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-amber-500 mr-4"></div>
                <div>
                  <p class="text-sm font-semibold text-slate-900">Alerta: Quedan 6 días para presentar subsanación del expediente HV-008</p>
                  <p class="text-xs text-slate-500 mt-1">Ayer 15:45 PM</p>
                </div>
              </li>
              <li class="flex items-start">
                <div class="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-rose-500 mr-4"></div>
                <div>
                  <p class="text-sm font-semibold text-rose-600">Documento "CITV" rechazado en expediente HV-008</p>
                  <p class="text-xs text-slate-500 mt-1">Hace 2 días</p>
                </div>
              </li>
              <li class="flex items-start">
                <div class="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-sky-500 mr-4"></div>
                <div>
                  <p class="text-sm font-semibold text-slate-900">Su expediente HV-008 fue recibido en Mesa de Partes</p>
                  <p class="text-xs text-slate-500 mt-1">Hace 3 días</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in-up {
      animation: fadeInUp 0.5s ease-out forwards;
      opacity: 0;
      transform: translateY(10px);
    }
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    .delay-300 { animation-delay: 300ms; }
    @keyframes fadeInUp {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class AdministradoDashboardComponent {
  private authService = inject(AuthService);
  user = this.authService.currentUser;
}
