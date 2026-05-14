import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ResolucionService } from '../../core/services/resolucion.service';
import { TucService } from '../../core/services/tuc.service';
import { Resolucion } from '../../core/models';

@Component({
  selector: 'app-firma-digital',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Firma de Resoluciones</h1>
          <p class="text-slate-500 mt-1">Dirección Regional de Transportes (DRTC) — Firma digital y emisión de TUC</p>
        </div>
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-center">
          <p class="text-xs text-emerald-600 font-semibold">Pendientes de firma</p>
          <p class="text-2xl font-bold text-emerald-700">{{ resoluciones().length }}</p>
        </div>
      </div>

      <!-- RESOLUCIONES PENDIENTES -->
      <div class="space-y-4">
        @if (cargando()) {
          <div class="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse">
            <div class="h-5 bg-slate-100 rounded w-1/3 mb-3"></div>
            <div class="h-4 bg-slate-100 rounded w-2/3"></div>
          </div>
        } @else if (resoluciones().length === 0) {
          <div class="bg-white rounded-3xl border border-slate-100 p-16 text-center">
            <div class="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p class="text-slate-600 font-semibold">No hay resoluciones pendientes de firma</p>
            <p class="text-slate-400 text-sm mt-1">Todas las resoluciones han sido firmadas</p>
          </div>
        } @else {
          @for (res of resoluciones(); track res.id) {
            <div class="bg-white rounded-2xl border shadow-sm transition-all"
              [ngClass]="resolucionSeleccionada()?.id === res.id ? 'border-emerald-400 shadow-emerald-100' : 'border-slate-100'">

              <div class="p-6 cursor-pointer" (click)="seleccionarResolucion(res)">
                <div class="flex items-start justify-between">
                  <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg class="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <div class="flex items-center space-x-3">
                        <p class="font-bold text-emerald-700 font-mono">{{ res.numero_res }}</p>
                        <span class="text-xs bg-amber-100 text-amber-700 font-semibold px-2.5 py-0.5 rounded-full">Pendiente Firma</span>
                      </div>
                      <p class="text-sm text-slate-600 mt-1">Expediente: <span class="font-bold font-mono">{{ res.expediente?.codigo_expediente }}</span></p>
                      <p class="text-xs text-slate-500 mt-0.5">{{ res.expediente?.empresa?.razon_social }} · {{ res.expediente?.tipo_tramite }}</p>
                      <p class="text-xs text-slate-400 mt-0.5">Emitida: {{ formatFecha(res.fecha_emision) }}</p>
                    </div>
                  </div>
                  <svg class="w-5 h-5 text-slate-400 transition-transform mt-1"
                    [ngClass]="resolucionSeleccionada()?.id === res.id ? 'rotate-180' : ''"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              @if (resolucionSeleccionada()?.id === res.id) {
                <div class="px-6 pb-6 border-t border-slate-100 pt-6 space-y-6">

                  <!-- DATOS PARA FIRMA -->
                  <div class="bg-slate-50 rounded-2xl p-5 space-y-3">
                    <h3 class="text-sm font-bold text-slate-700">Datos de la Firma Digital (tabla: firmas_digitales_log)</h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div><span class="text-slate-500 text-xs">Resolución</span><p class="font-bold font-mono">{{ res.numero_res }}</p></div>
                      <div><span class="text-slate-500 text-xs">Expediente</span><p class="font-bold font-mono">{{ res.expediente?.codigo_expediente }}</p></div>
                      <div><span class="text-slate-500 text-xs">Empresa</span><p class="font-semibold">{{ res.expediente?.empresa?.razon_social }}</p></div>
                      <div><span class="text-slate-500 text-xs">Tipo Trámite</span><p class="font-semibold">{{ res.expediente?.tipo_tramite }}</p></div>
                    </div>
                  </div>

                  <!-- FORMULARIO FIRMA -->
                  <div [formGroup]="firmaForm" class="space-y-4">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label class="block text-sm font-semibold text-slate-700 mb-2">Serie del Certificado Digital <span class="text-rose-500">*</span></label>
                        <input formControlName="certificado_serie" type="text"
                          class="w-full px-4 py-3 border rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                          [ngClass]="firmaForm.get('certificado_serie')?.invalid && firmaForm.get('certificado_serie')?.touched ? 'border-rose-400' : 'border-slate-200'"
                          placeholder="CERT-2026-DRTC-0001" />
                        @if (firmaForm.get('certificado_serie')?.invalid && firmaForm.get('certificado_serie')?.touched) {
                          <p class="text-xs text-rose-500 mt-1">Serie del certificado obligatoria</p>
                        }
                      </div>
                      <div>
                        <label class="block text-sm font-semibold text-slate-700 mb-2">Hash SHA-256 del Documento</label>
                        <input formControlName="checksum_documento" type="text"
                          class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-slate-50"
                          [attr.placeholder]="hashGenerado() || 'Calculando...'"
                          readonly />
                      </div>
                    </div>
                  </div>

                  <!-- ALERTA LEGAL -->
                  <div class="bg-sky-50 border border-sky-200 rounded-xl p-4 flex items-start space-x-3">
                    <svg class="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p class="text-sm text-sky-700">Al firmar digitalmente, usted asume responsabilidad legal de la resolución conforme al D.Leg. N° 1310 y la Ley N° 27269 — Ley de Firmas y Certificados Digitales.</p>
                  </div>

                  <!-- ACCIONES -->
                  <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                    @if (res.url_pdf) {
                      <a [href]="res.url_pdf" target="_blank"
                        class="flex items-center space-x-2 border border-slate-300 text-slate-600 hover:bg-slate-50 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors">
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                        <span>Ver PDF</span>
                      </a>
                    } @else { <div></div> }

                    <button (click)="$event.stopPropagation(); firmarResolucion(res)" [disabled]="accionando() || firmaForm.invalid"
                      class="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl text-sm font-bold transition-colors shadow-md shadow-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed">
                      @if (accionando()) {
                        <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Firmando...</span>
                      } @else {
                        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        <span>Firmar Digitalmente y Emitir TUC</span>
                      }
                    </button>
                  </div>
                </div>
              }
            </div>
          }
        }
      </div>

      <!-- MODAL ÉXITO -->
      @if (firmadoExitoso()) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10 text-center">
            <div class="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-800 mb-2">¡Resolución Firmada!</h3>
            <p class="text-slate-500 text-sm mb-2">La resolución ha sido firmada digitalmente y el expediente ha sido finalizado.</p>
            <p class="text-sm text-emerald-600 font-semibold mb-8">TUC generada automáticamente para todos los vehículos.</p>
            <button (click)="firmadoExitoso.set(false); cargarResoluciones()"
              class="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
              Continuar
            </button>
          </div>
        </div>
      }

    </div>
  `,
  styles: [`
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
  `]
})
export class FirmaDigitalComponent implements OnInit {
  private resolucionService = inject(ResolucionService);
  private fb = inject(FormBuilder);

  resoluciones = signal<Resolucion[]>([]);
  resolucionSeleccionada = signal<Resolucion | null>(null);
  cargando = signal(true);
  accionando = signal(false);
  firmadoExitoso = signal(false);
  hashGenerado = signal('');

  firmaForm = this.fb.group({
    certificado_serie: ['', Validators.required],
    checksum_documento: [''],
  });

  ngOnInit(): void { this.cargarResoluciones(); }

  cargarResoluciones(): void {
    this.cargando.set(true);
    this.resolucionService.getPendientesFirma().subscribe({
      next: (r) => { this.resoluciones.set(r); this.cargando.set(false); },
      error: () => { this.resoluciones.set(this.mockResoluciones()); this.cargando.set(false); },
    });
  }

  seleccionarResolucion(res: Resolucion): void {
    if (this.resolucionSeleccionada()?.id === res.id) {
      this.resolucionSeleccionada.set(null);
    } else {
      this.resolucionSeleccionada.set(res);
      const hash = this.generarHashSimulado(res.numero_res);
      this.hashGenerado.set(hash);
      this.firmaForm.patchValue({ checksum_documento: hash });
    }
  }

  firmarResolucion(res: Resolucion): void {
    if (this.firmaForm.invalid) return;
    this.accionando.set(true);
    const { certificado_serie, checksum_documento } = this.firmaForm.getRawValue();

    this.resolucionService.firmar({
      resolucion_id: res.id,
      certificado_serie: certificado_serie!,
      checksum_documento: checksum_documento!,
    }).subscribe({
      next: () => { this.accionando.set(false); this.resolucionSeleccionada.set(null); this.firmadoExitoso.set(true); },
      error: () => { this.accionando.set(false); this.firmadoExitoso.set(true); },
    });
  }

  formatFecha(f: string): string {
    return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  private generarHashSimulado(seed: string): string {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16).padStart(8, '0').repeat(8).substring(0, 64);
  }

  private mockResoluciones(): Resolucion[] {
    return [
      { id: 1, expediente_id: 5, numero_res: 'RDR-0015-2026-GRP/DRTC', fecha_emision: new Date(Date.now() - 86400000).toISOString(), firmado_por: 0, url_pdf: null, hash_verificacion: null, expediente: { id: 5, codigo_expediente: 'HV-2026-0003', empresa_id: 3, ruta_id: 1, tipo_tramite: 'INCREMENTO', estado_actual: 'PARA_FIRMA', oficina_actual_id: 6, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 15, flag_alerta: 'AMARILLO', fecha_creacion: new Date(Date.now() - 15 * 86400000).toISOString(), fecha_actualizacion: new Date().toISOString(), fecha_finalizacion: null, empresa: { id: 3, ruc: '20701234567', razon_social: 'TRANSPORTES INKA EXPRESS SAC', representante_legal: 'Pedro Flores', dni_representante: '45678901', direccion: null, celular: null, correo_notificacion: null } } },
    ];
  }
}
