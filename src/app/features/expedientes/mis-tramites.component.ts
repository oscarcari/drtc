import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-mis-tramites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="animate-fade-in-up pb-10">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">Mis Trámites</h2>
          <p class="text-slate-500 mt-1">Bandeja Personal de Expedientes Registrados</p>
        </div>
        <a routerLink="/app/nuevo-tramite" class="bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold py-2 px-6 rounded-xl transition-colors shadow-md shadow-sky-500/20">
          + Nuevo Trámite
        </a>
      </div>

      <!-- Filtros -->
      <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8 flex flex-col md:flex-row gap-4 items-end">
        <div class="flex-1">
          <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Buscar Expediente</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
              </svg>
            </span>
            <input type="text" class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl py-2 pl-10 pr-3 focus:ring-sky-500 focus:border-sky-500" placeholder="Ej. HV-2026...">
          </div>
        </div>
        
        <div>
          <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Estado</label>
          <select class="bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-2 w-full md:w-48 focus:ring-sky-500 focus:border-sky-500">
            <option value="">Todos los Estados</option>
            <option value="recibido">Recibido (TD)</option>
            <option value="evaluacion">En Evaluación</option>
            <option value="observado">Observados</option>
            <option value="finalizado">Finalizados</option>
          </select>
        </div>

        <div>
           <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Desde - Hasta</label>
           <div class="flex space-x-2">
             <input type="date" class="bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-2 focus:ring-sky-500 focus:border-sky-500">
             <input type="date" class="bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-2 focus:ring-sky-500 focus:border-sky-500">
           </div>
        </div>
      </div>

      <!-- Tabla de Resultados -->
      <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/50">
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">N° Expediente</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Tipo de Trámite</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Fecha Registro</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Vehículo(s)</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">Estado Actual</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-bold text-slate-900">HV-2026-000245</td>
                <td class="px-6 py-4 text-sm text-slate-600">Sustitución Vehicular</td>
                <td class="px-6 py-4 text-sm text-slate-500">10 May 2026<br><span class="text-xs">08:30 AM</span></td>
                <td class="px-6 py-4 text-sm font-semibold text-slate-700">V1B-234</td>
                <td class="px-6 py-4">
                  <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">Finalizado (TUC)</span>
                </td>
                <td class="px-6 py-4 text-right">
                  <a routerLink="/app/seguimiento" class="text-sky-600 hover:text-sky-800 font-bold text-sm bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg transition-colors inline-block">Ver Seguimiento</a>
                </td>
              </tr>
              <tr class="hover:bg-slate-50 transition-colors bg-rose-50/30">
                <td class="px-6 py-4 font-bold text-slate-900">HV-2026-000246</td>
                <td class="px-6 py-4 text-sm text-slate-600">Incremento Vehicular</td>
                <td class="px-6 py-4 text-sm text-slate-500">08 May 2026<br><span class="text-xs">15:45 PM</span></td>
                <td class="px-6 py-4 text-sm font-semibold text-slate-700">Z3A-999, X1Y-888</td>
                <td class="px-6 py-4">
                  <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-rose-100 text-rose-700 border border-rose-200">Observado (SDT)</span>
                </td>
                <td class="px-6 py-4 text-right space-x-2">
                  <button class="text-rose-600 hover:text-rose-800 font-bold text-sm bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-colors inline-block">Subsanar</button>
                  <a routerLink="/app/seguimiento" class="text-slate-600 hover:text-slate-800 font-bold text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors inline-block">Detalle</a>
                </td>
              </tr>
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-bold text-slate-900">HV-2026-000248</td>
                <td class="px-6 py-4 text-sm text-slate-600">Sustitución Vehicular</td>
                <td class="px-6 py-4 text-sm text-slate-500">12 May 2026<br><span class="text-xs">09:15 AM</span></td>
                <td class="px-6 py-4 text-sm font-semibold text-slate-700">ABC-123</td>
                <td class="px-6 py-4">
                  <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-amber-100 text-amber-700 border border-amber-200">En Evaluación (SDT)</span>
                </td>
                <td class="px-6 py-4 text-right">
                  <a routerLink="/app/seguimiento" class="text-slate-600 hover:text-slate-800 font-bold text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors inline-block">Ver Seguimiento</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class MisTramitesComponent {}
