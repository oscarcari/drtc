import { Component } from '@angular/core';

@Component({
  selector: 'app-seguimiento',
  standalone: true,
  template: `
    <div class="animate-fade-in-up pb-10 max-w-4xl mx-auto">
      <div class="flex justify-between items-end mb-8">
        <div>
          <h2 class="text-3xl font-extrabold text-slate-900 tracking-tight">Seguimiento del Expediente</h2>
          <p class="text-slate-500 mt-1">Detalle y trazabilidad en tiempo real</p>
        </div>
        <button class="text-sky-600 bg-sky-50 hover:bg-sky-100 font-bold py-2 px-4 rounded-xl transition-colors text-sm border border-sky-100">
          Imprimir Estado
        </button>
      </div>
      
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-slate-100 pb-6 gap-4">
          <div>
            <span class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-amber-100 text-amber-700 border border-amber-200 mb-2">Observado (SDT)</span>
            <h3 class="text-2xl font-black text-slate-800">Expediente: HV-2026-000246</h3>
            <p class="text-slate-500 text-sm mt-1">Incremento Vehicular - Turismo Puno SRL</p>
          </div>
          <div class="text-right">
            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Fecha de Ingreso</p>
            <p class="font-bold text-slate-800">08 de Mayo, 2026</p>
          </div>
        </div>
        
        <!-- LÍNEA DE TIEMPO (6 PASOS) -->
        <div class="relative border-l-2 border-sky-100 ml-3 space-y-10">
          
          <!-- Paso 1: Recibido -->
          <div class="relative pl-8">
            <div class="absolute w-6 h-6 bg-emerald-500 rounded-full -left-[13px] border-4 border-white flex items-center justify-center shadow">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
            </div>
            <h4 class="font-bold text-slate-900 text-lg">Paso 1: Recepción (Mesa de Partes - TD)</h4>
            <p class="text-sm text-slate-500 mt-1">Revisión inicial de requisitos cumplida.</p>
            <p class="text-xs font-bold text-slate-400 mt-1">08 de Mayo, 15:45 PM</p>
          </div>
          
          <!-- Paso 2: Evaluación Técnica (ACTUAL/OBSERVADO) -->
          <div class="relative pl-8">
            <div class="absolute w-6 h-6 bg-rose-500 rounded-full -left-[13px] border-4 border-white shadow-md shadow-rose-500/40 flex items-center justify-center animate-pulse">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </div>
            <h4 class="font-bold text-rose-600 text-lg">Paso 2: Evaluación Técnica (SDT)</h4>
            <p class="text-sm text-slate-500 mt-1">El expediente se encuentra en revisión técnica y requiere subsanación.</p>
            <p class="text-xs font-bold text-slate-400 mt-1">10 de Mayo, 09:15 AM</p>

            <!-- VISOR DE OBSERVACIONES (Bandeja de Subsanación) -->
            <div class="mt-4 bg-rose-50 border border-rose-200 rounded-2xl p-5">
               <div class="flex items-start mb-3">
                 <div class="bg-rose-100 text-rose-600 p-2 rounded-lg mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
                 </div>
                 <div>
                   <h5 class="font-bold text-rose-800">Motivo de Observación</h5>
                   <p class="text-sm text-rose-700 mt-1">"El Certificado de Inspección Técnica Vehicular (CITV) adjunto no corresponde al vehículo de placa Z3A-999 o se encuentra ilegible. Por favor volver a subir el documento escaneado."</p>
                   <p class="text-xs text-rose-600 font-medium mt-2">Funcionario Evaluador: <span class="font-bold">Ing. Carlos Mendoza (SDT)</span></p>
                 </div>
               </div>
               
               <div class="mt-4 pt-4 border-t border-rose-200/50 flex flex-col md:flex-row gap-3 items-center justify-between">
                 <div class="w-full">
                   <label class="block text-xs font-bold text-rose-700 uppercase mb-1">Cargar Nuevo Documento (PDF)</label>
                   <input type="file" class="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-white file:text-rose-700 hover:file:bg-rose-100 cursor-pointer">
                 </div>
                 <button class="w-full md:w-auto bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-6 rounded-xl transition-colors shadow-md shadow-rose-500/20 whitespace-nowrap">
                   Subir y Corregir
                 </button>
               </div>
            </div>
          </div>

          <!-- Paso 3: Conformidad -->
          <div class="relative pl-8 opacity-40">
            <div class="absolute w-6 h-6 bg-slate-200 rounded-full -left-[13px] border-4 border-white"></div>
            <h4 class="font-bold text-slate-600 text-lg">Paso 3: Conformidad (DCT)</h4>
            <p class="text-sm text-slate-500 mt-1">A la espera de informe favorable para Visto Bueno de la Dirección.</p>
          </div>

          <!-- Paso 4: Opinión Legal -->
          <div class="relative pl-8 opacity-40">
            <div class="absolute w-6 h-6 bg-slate-200 rounded-full -left-[13px] border-4 border-white"></div>
            <h4 class="font-bold text-slate-600 text-lg">Paso 4: Opinión Legal (OAJ)</h4>
            <p class="text-sm text-slate-500 mt-1">A la espera de revisión en Asesoría Jurídica y redacción de resolución.</p>
          </div>

          <!-- Paso 5: Firma Digital -->
          <div class="relative pl-8 opacity-40">
            <div class="absolute w-6 h-6 bg-slate-200 rounded-full -left-[13px] border-4 border-white"></div>
            <h4 class="font-bold text-slate-600 text-lg">Paso 5: Firma Digital (Director DRTC)</h4>
            <p class="text-sm text-slate-500 mt-1">A la espera de firma electrónica de la Resolución Directoral.</p>
          </div>

          <!-- Paso 6: Finalizado -->
          <div class="relative pl-8 opacity-40">
             <div class="absolute w-6 h-6 bg-slate-200 rounded-full -left-[13px] border-4 border-white"></div>
             <h4 class="font-bold text-slate-600 text-lg">Paso 6: Finalizado (Emisión TUC)</h4>
             <p class="text-sm text-slate-500 mt-1">Generación de Tarjeta Única de Circulación.</p>
          </div>
        </div>
      </div>

      <!-- SECCIÓN DE DESCARGAS (Mocked as disabled for this state) -->
      <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 class="text-xl font-bold text-slate-800 mb-2">Documentos Emitidos</h3>
        <p class="text-sm text-slate-500 mb-6">Los documentos estarán disponibles para descarga al finalizar el trámite.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-50 pointer-events-none">
          <div class="border border-slate-200 p-5 rounded-2xl flex items-center justify-between bg-slate-50">
            <div class="flex items-center">
              <div class="bg-rose-100 p-2 rounded-lg mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-slate-800">Resolución Directoral</h4>
                <p class="text-xs text-slate-500 mt-1">PDF Firmado Digitalmente</p>
              </div>
            </div>
            <button class="bg-slate-200 text-slate-500 text-sm font-bold py-2 px-4 rounded-xl">Descargar</button>
          </div>

          <div class="border border-slate-200 p-5 rounded-2xl flex items-center justify-between bg-slate-50">
            <div class="flex items-center">
              <div class="bg-emerald-100 p-2 rounded-lg mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h4 class="font-bold text-slate-800">TUC Digital</h4>
                <p class="text-xs text-slate-500 mt-1">Con Código QR de Verificación</p>
              </div>
            </div>
            <button class="bg-slate-200 text-slate-500 text-sm font-bold py-2 px-4 rounded-xl">Descargar</button>
          </div>
        </div>
      </div>

    </div>
  `
})
export class SeguimientoComponent {}
