import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="animate-fade-in-up pb-10 max-w-4xl mx-auto">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">Notificaciones</h2>
          <p class="text-slate-500 mt-1">Alertas preventivas y mensajes del sistema</p>
        </div>
        <button class="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold py-2 px-4 rounded-xl transition-colors shadow-sm">
          Marcar todas como leídas
        </button>
      </div>

      <!-- Filtros -->
      <div class="flex space-x-2 mb-6">
        <button class="px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-bold shadow-sm">Todas (4)</button>
        <button class="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors">Alertas de Plazos</button>
        <button class="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors">Documentación</button>
        <button class="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors">Avisos de Emisión</button>
      </div>

      <!-- Lista de Notificaciones -->
      <div class="space-y-4">
        
        <!-- Aviso de Emisión -->
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group">
          <div class="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
          <div class="bg-emerald-50 text-emerald-600 p-3 rounded-xl flex-shrink-0 group-hover:bg-emerald-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="flex-1">
            <div class="flex justify-between items-start mb-1">
              <h4 class="text-emerald-700 font-bold text-lg">TUC Emitida</h4>
              <span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">Hoy, 10:30 AM</span>
            </div>
            <p class="text-slate-600 mb-3">La Tarjeta Única de Circulación para su expediente <span class="font-bold text-slate-800">HV-2026-000245</span> ha sido firmada y ya se encuentra disponible para su descarga o recojo físico.</p>
            <button class="text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg transition-colors inline-flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Descargar TUC
            </button>
          </div>
        </div>

        <!-- Alerta de Plazos -->
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group">
          <div class="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
          <div class="bg-amber-50 text-amber-600 p-3 rounded-xl flex-shrink-0 group-hover:bg-amber-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="flex-1">
            <div class="flex justify-between items-start mb-1">
              <h4 class="text-amber-700 font-bold text-lg">Alerta de Plazos</h4>
              <span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">Ayer, 15:45 PM</span>
            </div>
            <p class="text-slate-600 mb-3">Quedan <span class="font-bold text-rose-600">6 días</span> para cumplir con el levantamiento de observaciones del expediente <span class="font-bold text-slate-800">HV-2026-000246</span> antes del silencio administrativo negativo.</p>
            <a routerLink="/app/mis-expedientes" class="text-sm font-bold text-slate-700 bg-amber-100 hover:bg-amber-200 px-4 py-2 rounded-lg transition-colors inline-block">
              Ver Expediente
            </a>
          </div>
        </div>

        <!-- Alerta de Documentación (Rechazo) -->
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-rose-100 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group">
          <div class="absolute left-0 top-0 bottom-0 w-1 bg-rose-500"></div>
          <div class="bg-rose-50 text-rose-600 p-3 rounded-xl flex-shrink-0 group-hover:bg-rose-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="flex-1">
            <div class="flex justify-between items-start mb-1">
              <h4 class="text-rose-700 font-bold text-lg">Documentación Observada</h4>
              <span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">Hace 2 días</span>
            </div>
            <p class="text-slate-600 mb-3">El documento <span class="font-bold text-slate-800">"CITV Vigente"</span> ha sido rechazado por el evaluador en el expediente HV-2026-000246. Motivo: <span class="italic text-slate-500">"El certificado está borroso y no se distingue el número de chasis."</span></p>
            <a routerLink="/app/seguimiento" class="text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded-lg transition-colors inline-block">
              Subsanar Documento
            </a>
          </div>
        </div>

        <!-- Mensaje General / Informativo -->
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer opacity-75">
          <div class="bg-slate-100 text-slate-600 p-3 rounded-xl flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="flex-1">
            <div class="flex justify-between items-start mb-1">
              <h4 class="text-slate-700 font-bold text-lg">Recepción Confirmada</h4>
              <span class="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">Hace 3 días</span>
            </div>
            <p class="text-slate-600">Su expediente <span class="font-bold text-slate-800">HV-2026-000248</span> fue recibido correctamente en Mesa de Partes (TD) y pasará a Evaluación Técnica.</p>
          </div>
        </div>

      </div>
    </div>
  `
})
export class NotificacionesComponent {}
