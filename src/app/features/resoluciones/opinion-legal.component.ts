import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ExpedienteService } from '../../core/services/expediente.service';
import { ResolucionService } from '../../core/services/resolucion.service';
import { Expediente, ESTADO_EXPEDIENTE_COLOR, ESTADO_EXPEDIENTE_LABEL, FLAG_ALERTA_COLOR } from '../../core/models';

@Component({
  selector: 'app-opinion-legal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Opinión Legal</h1>
          <p class="text-slate-500 mt-1">Oficina de Asesoría Jurídica (OAJ) — Análisis legal y proyecto de resolución</p>
        </div>
        <div class="bg-violet-50 border border-violet-200 rounded-xl px-4 py-2.5 text-center">
          <p class="text-xs text-violet-600 font-semibold">En revisión legal</p>
          <p class="text-2xl font-bold text-violet-700">{{ expedientes().length }}</p>
        </div>
      </div>

      <!-- EXPEDIENTES PARA ANÁLISIS LEGAL -->
      <div class="space-y-4">
        @if (cargando()) {
          <div class="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse">
            <div class="h-5 bg-slate-100 rounded w-1/3 mb-3"></div>
            <div class="h-4 bg-slate-100 rounded w-1/2"></div>
          </div>
        } @else if (expedientes().length === 0) {
          <div class="bg-white rounded-3xl border border-slate-100 p-16 text-center">
            <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
            <p class="text-slate-400 font-medium">Sin expedientes para análisis legal</p>
          </div>
        } @else {
          @for (exp of expedientes(); track exp.id) {
            <div class="bg-white rounded-2xl border shadow-sm transition-all"
              [ngClass]="expedienteSeleccionado()?.id === exp.id ? 'border-violet-400 shadow-violet-100' : 'border-slate-100'">

              <div class="p-6 flex items-center justify-between cursor-pointer" (click)="seleccionarExpediente(exp)">
                <div class="flex items-center space-x-4">
                  <div class="w-3 h-3 rounded-full" [ngClass]="alertaColor(exp.flag_alerta)"></div>
                  <div>
                    <div class="flex items-center space-x-3">
                      <span class="font-bold font-mono text-violet-700">{{ exp.codigo_expediente }}</span>
                      <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        [ngClass]="exp.tipo_tramite === 'INCREMENTO' ? 'bg-sky-100 text-sky-700' : 'bg-violet-100 text-violet-700'">
                        {{ exp.tipo_tramite }}
                      </span>
                    </div>
                    <p class="text-sm text-slate-600 mt-1">{{ exp.empresa?.razon_social }} · RUC {{ exp.empresa?.ruc }}</p>
                    <p class="text-xs text-slate-400">Ruta: {{ exp.ruta?.codigo_ruta }} — {{ exp.ruta?.nombre_ruta }}</p>
                  </div>
                </div>
                <div class="flex items-center space-x-3">
                  <span class="text-xs font-semibold px-3 py-1.5 rounded-full" [ngClass]="estadoColor(exp.estado_actual)">
                    {{ estadoLabel(exp.estado_actual) }}
                  </span>
                  <svg class="w-5 h-5 text-slate-400 transition-transform"
                    [ngClass]="expedienteSeleccionado()?.id === exp.id ? 'rotate-180' : ''"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              @if (expedienteSeleccionado()?.id === exp.id) {
                <div class="px-6 pb-6 border-t border-slate-100 pt-6 space-y-6">

                  <!-- DATOS DEL EXPEDIENTE -->
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div class="bg-slate-50 rounded-xl p-4">
                      <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Tipo</p>
                      <p class="text-sm font-bold text-slate-800 mt-1">{{ exp.tipo_tramite }}</p>
                    </div>
                    <div class="bg-slate-50 rounded-xl p-4">
                      <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Prioridad</p>
                      <p class="text-sm font-bold text-slate-800 mt-1">{{ exp.prioridad }}</p>
                    </div>
                    <div class="bg-slate-50 rounded-xl p-4">
                      <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Días transcurridos</p>
                      <p class="text-sm font-bold text-slate-800 mt-1">{{ exp.dias_transcurridos }} días</p>
                    </div>
                    <div class="bg-slate-50 rounded-xl p-4">
                      <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide">Ruta</p>
                      <p class="text-sm font-bold text-slate-800 mt-1">{{ exp.ruta?.codigo_ruta }}</p>
                    </div>
                  </div>

                  <!-- FORMULARIO OPINIÓN LEGAL -->
                  <div [formGroup]="opinionForm" class="space-y-5">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label class="block text-sm font-semibold text-slate-700 mb-2">N° de Resolución Proyectada <span class="text-rose-500">*</span></label>
                        <input formControlName="numero_res" type="text"
                          class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                          [ngClass]="opinionForm.get('numero_res')?.invalid && opinionForm.get('numero_res')?.touched ? 'border-rose-400' : 'border-slate-200'"
                          placeholder="RDR-0234-2026-GRP/DRTC" />
                        @if (opinionForm.get('numero_res')?.invalid && opinionForm.get('numero_res')?.touched) {
                          <p class="text-xs text-rose-500 mt-1">Campo obligatorio</p>
                        }
                      </div>
                      <div>
                        <label class="block text-sm font-semibold text-slate-700 mb-2">Dictamen</label>
                        <select formControlName="dictamen"
                          class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500">
                          <option value="FAVORABLE">Opinión Favorable</option>
                          <option value="DESFAVORABLE">Opinión Desfavorable</option>
                          <option value="CONDICIONADO">Condicionado</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label class="block text-sm font-semibold text-slate-700 mb-2">Análisis Jurídico <span class="text-rose-500">*</span></label>
                      <textarea formControlName="analisis" rows="5"
                        class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 resize-none"
                        placeholder="Habiendo revisado el expediente N° ..., y en conformidad con el Decreto Supremo N° 017-2009-MTC y sus modificatorias, se determina que..."></textarea>
                    </div>

                    <div>
                      <label class="block text-sm font-semibold text-slate-700 mb-2">Fundamento Legal</label>
                      <textarea formControlName="fundamento" rows="3"
                        class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 resize-none"
                        placeholder="D.S. N° 017-2009-MTC, Reglamento Nacional de Transporte..."></textarea>
                    </div>
                  </div>

                  <!-- ACCIONES -->
                  <div class="flex items-center justify-between pt-4 border-t border-slate-100">
                    <button (click)="$event.stopPropagation(); observar(exp)" [disabled]="accionando()"
                      class="border border-rose-400 text-rose-700 hover:bg-rose-50 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                      Emitir Dictamen Desfavorable
                    </button>
                    <button (click)="$event.stopPropagation(); enviarAFirma(exp)" [disabled]="accionando() || opinionForm.invalid"
                      class="flex items-center space-x-2 bg-violet-500 hover:bg-violet-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                      @if (accionando()) {
                        <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      }
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                      <span>{{ accionando() ? 'Procesando...' : 'Enviar a Firma de Resolución' }}</span>
                    </button>
                  </div>
                </div>
              }
            </div>
          }
        }
      </div>
    </div>
  `,
  styles: [`
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
  `]
})
export class OpinionLegalComponent implements OnInit {
  private expedienteService = inject(ExpedienteService);
  private resolucionService = inject(ResolucionService);
  private fb = inject(FormBuilder);

  expedientes = signal<Expediente[]>([]);
  expedienteSeleccionado = signal<Expediente | null>(null);
  cargando = signal(true);
  accionando = signal(false);

  opinionForm = this.fb.group({
    numero_res: ['', Validators.required],
    dictamen: ['FAVORABLE'],
    analisis: ['', Validators.required],
    fundamento: [''],
  });

  ngOnInit(): void {
    this.expedienteService.getAll({ estado: 'EN_EVALUACION', oficina_actual_id: 5 }).subscribe({
      next: (r) => { this.expedientes.set(r.data); this.cargando.set(false); },
      error: () => { this.expedientes.set(this.mockExpedientes()); this.cargando.set(false); },
    });
  }

  seleccionarExpediente(exp: Expediente): void {
    if (this.expedienteSeleccionado()?.id === exp.id) {
      this.expedienteSeleccionado.set(null);
    } else {
      this.expedienteSeleccionado.set(exp);
      const anio = new Date().getFullYear();
      this.opinionForm.patchValue({ numero_res: `RDR-${String(this.expedientes().indexOf(exp) + 1).padStart(4, '0')}-${anio}-GRP/DRTC` });
    }
  }

  enviarAFirma(exp: Expediente): void {
    if (this.opinionForm.invalid) return;
    this.accionando.set(true);
    const { numero_res } = this.opinionForm.getRawValue();

    this.resolucionService.create({ expediente_id: exp.id, numero_res: numero_res! }).subscribe({
      next: () => {
        this.expedienteService.derivar({ expediente_id: exp.id, oficina_destino_id: 6, accion_realizada: 'PARA FIRMA', proveido_comentario: 'Dictamen legal emitido, enviado a firma de Director' }).subscribe({
          next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
          error: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
        });
      },
      error: () => { this.accionando.set(false); alert('Simulación: Resolución generada y enviada a DRTC para firma'); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
    });
  }

  observar(exp: Expediente): void {
    this.accionando.set(true);
    this.expedienteService.observar(exp.id, this.opinionForm.get('analisis')?.value ?? '').subscribe({
      next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
      error: () => { this.accionando.set(false); },
    });
  }

  alertaColor(f: string): string { return (FLAG_ALERTA_COLOR as any)[f] ?? 'bg-slate-400'; }
  estadoColor(e: string): string { return (ESTADO_EXPEDIENTE_COLOR as any)[e] ?? 'bg-slate-100 text-slate-600'; }
  estadoLabel(e: string): string { return (ESTADO_EXPEDIENTE_LABEL as any)[e] ?? e; }

  private mockExpedientes(): Expediente[] {
    return [{ id: 5, codigo_expediente: 'HV-2026-0003', empresa_id: 3, ruta_id: 1, tipo_tramite: 'INCREMENTO', estado_actual: 'EN_EVALUACION', oficina_actual_id: 5, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 14, flag_alerta: 'AMARILLO', fecha_creacion: new Date(Date.now() - 14 * 86400000).toISOString(), fecha_actualizacion: new Date().toISOString(), fecha_finalizacion: null, empresa: { id: 3, ruc: '20701234567', razon_social: 'TRANSPORTES INKA EXPRESS SAC', representante_legal: 'Pedro Flores', dni_representante: '45678901', direccion: 'Jr. Moquegua 789', celular: '953456789', correo_notificacion: null }, ruta: { id: 1, codigo_ruta: 'PUN-JUL-001', nombre_ruta: 'Puno – Juliaca', itinerario: 'Puno → Juliaca', estado_ruta: 'ACTIVA' } }];
  }
}
