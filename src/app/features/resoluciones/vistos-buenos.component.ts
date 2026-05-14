import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ExpedienteService } from '../../core/services/expediente.service';
import { MovimientoService } from '../../core/services/movimiento.service';
import { Expediente, HistorialMovimiento, ESTADO_EXPEDIENTE_COLOR, ESTADO_EXPEDIENTE_LABEL, FLAG_ALERTA_COLOR } from '../../core/models';

@Component({
  selector: 'app-vistos-buenos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Vistos Buenos</h1>
          <p class="text-slate-500 mt-1">Dirección de Circulación Terrestre (DCT) — Autorización intermedia</p>
        </div>
        <div class="bg-sky-50 border border-sky-200 rounded-xl px-4 py-2.5 text-center">
          <p class="text-xs text-sky-600 font-semibold">Pendientes</p>
          <p class="text-2xl font-bold text-sky-700">{{ expedientes().length }}</p>
        </div>
      </div>

      <!-- LISTA DE EXPEDIENTES -->
      <div class="grid grid-cols-1 gap-4">
        @if (cargando()) {
          @for (i of [1,2]; track i) {
            <div class="bg-white rounded-2xl border border-slate-100 p-6 animate-pulse">
              <div class="h-5 bg-slate-100 rounded w-1/3 mb-3"></div>
              <div class="h-4 bg-slate-100 rounded w-1/2"></div>
            </div>
          }
        } @else if (expedientes().length === 0) {
          <div class="bg-white rounded-3xl border border-slate-100 p-16 text-center">
            <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-slate-400 font-medium">Sin expedientes pendientes</p>
          </div>
        } @else {
          @for (exp of expedientes(); track exp.id) {
            <div class="bg-white rounded-2xl border shadow-sm transition-all cursor-pointer"
              [ngClass]="expedienteSeleccionado()?.id === exp.id ? 'border-sky-400 shadow-sky-100' : 'border-slate-100 hover:border-slate-300'"
              (click)="seleccionarExpediente(exp)">
              <div class="p-6">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4">
                    <div class="w-3 h-3 rounded-full flex-shrink-0" [ngClass]="alertaColor(exp.flag_alerta)"></div>
                    <div>
                      <div class="flex items-center space-x-3">
                        <span class="font-bold font-mono text-sky-700">{{ exp.codigo_expediente }}</span>
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                          [ngClass]="exp.tipo_tramite === 'INCREMENTO' ? 'bg-sky-100 text-sky-700' : 'bg-violet-100 text-violet-700'">
                          {{ exp.tipo_tramite }}
                        </span>
                        @if (exp.prioridad === 'URGENTE') {
                          <span class="text-xs font-bold bg-amber-100 text-amber-700 px-2.5 py-0.5 rounded-full">URGENTE</span>
                        }
                      </div>
                      <p class="text-sm text-slate-600 mt-1">{{ exp.empresa?.razon_social }}</p>
                      <p class="text-xs text-slate-400">{{ exp.ruta?.codigo_ruta }} · {{ exp.dias_transcurridos }} días transcurridos</p>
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
              </div>

              <!-- PANEL EXPANDIDO -->
              @if (expedienteSeleccionado()?.id === exp.id) {
                <div class="px-6 pb-6 border-t border-slate-100 pt-6 space-y-5">

                  <!-- HISTORIAL -->
                  <div>
                    <h3 class="text-sm font-bold text-slate-700 mb-3">Historial de Movimientos (tabla: historial_movimientos)</h3>
                    <div class="space-y-2">
                      @for (mov of movimientos(); track mov.id) {
                        <div class="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                          <div class="w-8 h-8 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <svg class="w-4 h-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                          </div>
                          <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between">
                              <p class="text-xs font-bold text-slate-700">{{ mov.accion_realizada }}</p>
                              <p class="text-xs text-slate-400">{{ formatFecha(mov.fecha_salida) }}</p>
                            </div>
                            <p class="text-xs text-slate-500 mt-0.5">{{ mov.oficina_origen?.nombre_oficina }} → {{ mov.oficina_destino?.nombre_oficina }}</p>
                            @if (mov.proveido_comentario) {
                              <p class="text-xs text-slate-600 mt-1 italic">"{{ mov.proveido_comentario }}"</p>
                            }
                          </div>
                        </div>
                      }
                    </div>
                  </div>

                  <!-- FORMULARIO VISTO BUENO -->
                  <div [formGroup]="vistoBuenoForm">
                    <label class="block text-sm font-semibold text-slate-700 mb-2">Comentario del Visto Bueno</label>
                    <textarea formControlName="comentario" rows="3"
                      class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 resize-none"
                      placeholder="Ingrese el proveído de conformidad..."></textarea>
                  </div>

                  <!-- ACCIONES -->
                  <div class="flex items-center justify-between">
                    <button (click)="$event.stopPropagation(); observar(exp)" [disabled]="accionando()"
                      class="border border-amber-400 text-amber-700 hover:bg-amber-50 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                      Observar
                    </button>
                    <button (click)="$event.stopPropagation(); darVistoBueno(exp)" [disabled]="accionando()"
                      class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                      @if (accionando()) {
                        <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      }
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span>{{ accionando() ? 'Procesando...' : 'Dar Visto Bueno → OAJ' }}</span>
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
export class VistosBuenosComponent implements OnInit {
  private expedienteService = inject(ExpedienteService);
  private movimientoService = inject(MovimientoService);
  private fb = inject(FormBuilder);

  expedientes = signal<Expediente[]>([]);
  expedienteSeleccionado = signal<Expediente | null>(null);
  movimientos = signal<HistorialMovimiento[]>([]);
  cargando = signal(true);
  accionando = signal(false);

  vistoBuenoForm = this.fb.group({ comentario: ['', Validators.required] });

  ngOnInit(): void {
    this.expedienteService.getAll({ estado: 'EN_EVALUACION', oficina_actual_id: 4 }).subscribe({
      next: (r) => { this.expedientes.set(r.data); this.cargando.set(false); },
      error: () => { this.expedientes.set(this.mockExpedientes()); this.cargando.set(false); },
    });
  }

  seleccionarExpediente(exp: Expediente): void {
    if (this.expedienteSeleccionado()?.id === exp.id) {
      this.expedienteSeleccionado.set(null);
      return;
    }
    this.expedienteSeleccionado.set(exp);
    this.movimientoService.getByExpediente(exp.id).subscribe({
      next: (m) => this.movimientos.set(m),
      error: () => this.movimientos.set(this.mockMovimientos(exp.id)),
    });
  }

  darVistoBueno(exp: Expediente): void {
    this.accionando.set(true);
    this.expedienteService.derivar({
      expediente_id: exp.id,
      oficina_destino_id: 5,
      accion_realizada: 'VISTO BUENO',
      proveido_comentario: this.vistoBuenoForm.get('comentario')?.value ?? '',
    }).subscribe({
      next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
      error: () => { this.accionando.set(false); alert('Simulación: Visto bueno registrado, enviado a OAJ'); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
    });
  }

  observar(exp: Expediente): void {
    this.accionando.set(true);
    this.expedienteService.observar(exp.id, this.vistoBuenoForm.get('comentario')?.value ?? '').subscribe({
      next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.ngOnInit(); },
      error: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); },
    });
  }

  alertaColor(f: string): string { return (FLAG_ALERTA_COLOR as any)[f] ?? 'bg-slate-400'; }
  estadoColor(e: string): string { return (ESTADO_EXPEDIENTE_COLOR as any)[e] ?? 'bg-slate-100 text-slate-600'; }
  estadoLabel(e: string): string { return (ESTADO_EXPEDIENTE_LABEL as any)[e] ?? e; }
  formatFecha(f: string): string { return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }); }

  private mockExpedientes(): Expediente[] {
    return [{ id: 4, codigo_expediente: 'HV-2026-0004', empresa_id: 1, ruta_id: 1, tipo_tramite: 'SUSTITUCION', estado_actual: 'EN_EVALUACION', oficina_actual_id: 4, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 8, flag_alerta: 'VERDE', fecha_creacion: new Date(Date.now() - 8 * 86400000).toISOString(), fecha_actualizacion: new Date().toISOString(), fecha_finalizacion: null, empresa: { id: 1, ruc: '20501234567', razon_social: 'TRANS PUNO SAC', representante_legal: 'Juan Quispe', dni_representante: '12345678', direccion: null, celular: null, correo_notificacion: null }, ruta: { id: 1, codigo_ruta: 'PUN-JUL-001', nombre_ruta: 'Puno – Juliaca', itinerario: null, estado_ruta: 'ACTIVA' } }];
  }

  private mockMovimientos(expediente_id: number): HistorialMovimiento[] {
    return [
      { id: 1, expediente_id, oficina_origen_id: 2, oficina_destino_id: 3, usuario_emisor_id: 2, usuario_receptor_id: 3, accion_realizada: 'DERIVADO', proveido_comentario: 'Documentación completa y legible', fecha_salida: new Date(Date.now() - 6 * 86400000).toISOString(), fecha_recepcion: new Date(Date.now() - 5 * 86400000).toISOString(), oficina_origen: { id: 2, nombre_oficina: 'Trámite Documentario', codigo_oficina: 'TD', orden_flujo: 2 }, oficina_destino: { id: 3, nombre_oficina: 'Subdirección de Transportes', codigo_oficina: 'SDT', orden_flujo: 3 } },
      { id: 2, expediente_id, oficina_origen_id: 3, oficina_destino_id: 4, usuario_emisor_id: 3, usuario_receptor_id: 4, accion_realizada: 'APROBADO TÉCNICAMENTE', proveido_comentario: 'Vehículo cumple con especificaciones técnicas requeridas', fecha_salida: new Date(Date.now() - 2 * 86400000).toISOString(), fecha_recepcion: new Date(Date.now() - 86400000).toISOString(), oficina_origen: { id: 3, nombre_oficina: 'Subdirección de Transportes', codigo_oficina: 'SDT', orden_flujo: 3 }, oficina_destino: { id: 4, nombre_oficina: 'Dirección de Circulación Terrestre', codigo_oficina: 'DCT', orden_flujo: 4 } },
    ];
  }
}
