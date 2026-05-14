import { Component } from '@angular/core';

@Component({
  selector: 'app-evaluacion',
  standalone: true,
  template: `
    <div class="animate-fade-in-up pb-10">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">Evaluación Técnica</h2>
          <p class="text-slate-500 mt-1">Módulo 3: Subdirección de Transportes (SDT)</p>
        </div>
        <div class="flex space-x-2">
          <span class="px-4 py-2 bg-slate-800 text-white text-sm font-bold rounded-full flex items-center shadow-md">
            Expediente: HV-2026-000245
          </span>
          <span class="px-4 py-2 bg-amber-100 text-amber-700 text-sm font-bold rounded-full flex items-center shadow-sm border border-amber-200">
            Estado: En Evaluación
          </span>
        </div>
      </div>

      <!-- Checklist Documental -->
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <h3 class="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
          Checklist Documental
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <label class="flex items-center space-x-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:bg-sky-50 transition-colors cursor-pointer">
            <input type="checkbox" class="rounded text-sky-500 focus:ring-sky-500 h-5 w-5" checked>
            <span class="text-slate-700 font-medium text-sm">SOAT válido verificado</span>
          </label>
          <label class="flex items-center space-x-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:bg-sky-50 transition-colors cursor-pointer">
            <input type="checkbox" class="rounded text-sky-500 focus:ring-sky-500 h-5 w-5" checked>
            <span class="text-slate-700 font-medium text-sm">CITV vigente verificado</span>
          </label>
          <label class="flex items-center space-x-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:bg-sky-50 transition-colors cursor-pointer">
            <input type="checkbox" class="rounded text-sky-500 focus:ring-sky-500 h-5 w-5" checked>
            <span class="text-slate-700 font-medium text-sm">Tarjeta de Propiedad concuerda</span>
          </label>
          <label class="flex items-center space-x-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:bg-sky-50 transition-colors cursor-pointer">
            <input type="checkbox" class="rounded text-sky-500 focus:ring-sky-500 h-5 w-5" checked>
            <span class="text-slate-700 font-medium text-sm">Placa válida en sistema</span>
          </label>
          <label class="flex items-center space-x-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:bg-sky-50 transition-colors cursor-pointer">
            <input type="checkbox" class="rounded text-sky-500 focus:ring-sky-500 h-5 w-5" checked>
            <span class="text-slate-700 font-medium text-sm">Documentación completa</span>
          </label>
        </div>
      </div>

      <!-- Validación Técnica Vehicular -->
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <h3 class="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          Validación Técnica Vehicular
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Condiciones Técnicas</label>
            <select class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:ring-sky-500 focus:border-sky-500 p-3">
              <option>Óptimas - Apto para servicio</option>
              <option>Regulares - Requiere revisión</option>
              <option>Deficientes - No apto</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Estado del Vehículo (Categoría)</label>
            <select class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl focus:ring-sky-500 focus:border-sky-500 p-3">
              <option>Corresponde a M3</option>
              <option>Corresponde a M2</option>
              <option>No corresponde al servicio</option>
            </select>
          </div>
          <div>
            <label class="flex items-center space-x-3 mt-4">
              <input type="checkbox" class="rounded text-emerald-500 focus:ring-emerald-500 h-5 w-5" checked>
              <span class="text-slate-800 font-bold">El vehículo CUMPLE los requisitos técnicos</span>
            </label>
          </div>
          <div class="md:col-span-2">
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Observaciones Técnicas</label>
            <textarea class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-3 h-20" placeholder="Especifique cualquier detalle técnico relevante..."></textarea>
          </div>
        </div>
      </div>

      <!-- Informe Técnico y Resultado -->
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8 border-t-4 border-t-sky-500">
        <h3 class="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Informe Técnico</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Número de Informe</label>
            <div class="flex">
              <span class="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 text-slate-500 font-bold text-sm">
                INF-TEC-
              </span>
              <input type="text" class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-r-xl p-3" value="2026-00102">
            </div>
          </div>
          <div class="md:col-span-2">
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Contenido Principal</label>
            <textarea class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-3 h-32" placeholder="Desarrollo del informe..."></textarea>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Conclusiones</label>
            <textarea class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-3 h-24" placeholder="Ej. El vehículo cumple con las características establecidas en el D.S. 017-2009-MTC..."></textarea>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase mb-2">Recomendaciones</label>
            <textarea class="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl p-3 h-24" placeholder="Ej. Proceder con el visto bueno de la DCT..."></textarea>
          </div>
        </div>

        <!-- RESULTADO RADIO -->
        <div class="mt-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
          <label class="block text-sm font-black text-slate-800 uppercase mb-4 tracking-wider">Resultado de la Evaluación</label>
          <div class="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-6">
            <label class="flex items-center space-x-3 cursor-pointer">
              <input type="radio" name="resultado" value="aprobado" class="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300" checked>
              <span class="text-slate-800 font-bold text-lg">Aprobado</span>
            </label>
            <label class="flex items-center space-x-3 cursor-pointer">
              <input type="radio" name="resultado" value="observado" class="h-5 w-5 text-amber-500 focus:ring-amber-500 border-gray-300">
              <span class="text-slate-800 font-bold text-lg">Observado</span>
            </label>
            <label class="flex items-center space-x-3 cursor-pointer">
              <input type="radio" name="resultado" value="rechazado" class="h-5 w-5 text-rose-600 focus:ring-rose-500 border-gray-300">
              <span class="text-slate-800 font-bold text-lg">Rechazado</span>
            </label>
          </div>
        </div>
      </div>

      <div class="flex justify-end space-x-4">
        <button class="bg-white border border-slate-300 text-slate-700 font-bold py-3 px-6 rounded-xl transition-colors hover:bg-slate-50 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          Generar Informe PDF
        </button>
        <button class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-emerald-500/30 flex items-center">
          Enviar a DCT (Visto Bueno)
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>

    </div>
  `
})
export class EvaluacionComponent {}
