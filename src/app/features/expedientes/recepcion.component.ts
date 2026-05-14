import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ExpedienteService } from '../../core/services/expediente.service';
import { DocumentoService } from '../../core/services/documento.service';
import { Expediente, ExpedienteDocumento, ESTADO_EXPEDIENTE_COLOR, ESTADO_EXPEDIENTE_LABEL, FLAG_ALERTA_COLOR } from '../../core/models';

@Component({
  selector: 'app-recepcion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Recepción de Expedientes</h1>
          <p class="text-slate-500 mt-1">Mesa de Partes — Trámite Documentario (TD)</p>
        </div>
        <div class="flex items-center space-x-3">
          <div class="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
            <p class="text-xs text-amber-600 font-semibold">Bandeja de entrada</p>
            <p class="text-2xl font-bold text-amber-700">{{ expedientesPendientes().length }}</p>
          </div>
        </div>
      </div>

      <!-- TABLA EXPEDIENTES PENDIENTES -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h2 class="font-bold text-slate-800">Expedientes en Recepción</h2>
          <button (click)="cargarExpedientes()" class="text-xs text-sky-600 hover:text-sky-800 font-semibold flex items-center space-x-1">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            <span>Actualizar</span>
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Alerta</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Expediente</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Empresa / RUC</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ruta</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Prioridad</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Días</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acción</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7,8,9]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (expedientesPendientes().length === 0) {
                <tr>
                  <td colspan="9" class="px-6 py-16 text-center">
                    <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p class="text-slate-400 font-medium">Bandeja vacía</p>
                    <p class="text-slate-300 text-xs mt-1">No hay expedientes pendientes de recepción</p>
                  </td>
                </tr>
              } @else {
                @for (exp of expedientesPendientes(); track exp.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group" (click)="seleccionarExpediente(exp)" [ngClass]="{'bg-sky-50/30': expedienteSeleccionado()?.id === exp.id}">
                    <td class="px-6 py-4">
                      <div class="w-3 h-3 rounded-full" [ngClass]="alertaColor(exp.flag_alerta)"></div>
                    </td>
                    <td class="px-6 py-4">
                      <span class="font-bold font-mono text-sky-700 text-xs">{{ exp.codigo_expediente }}</span>
                      <p class="text-xs text-slate-400 mt-0.5">{{ formatFecha(exp.fecha_creacion) }}</p>
                    </td>
                    <td class="px-6 py-4">
                      <p class="font-semibold text-slate-800 text-xs">{{ exp.empresa?.razon_social || 'N/A' }}</p>
                      <p class="text-xs text-slate-400 font-mono">{{ exp.empresa?.ruc }}</p>
                    </td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-semibold px-2.5 py-1 rounded-full"
                        [ngClass]="exp.tipo_tramite === 'INCREMENTO' ? 'bg-sky-100 text-sky-700' : 'bg-violet-100 text-violet-700'">
                        {{ exp.tipo_tramite }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ exp.ruta?.codigo_ruta || '—' }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-semibold"
                        [ngClass]="exp.prioridad === 'URGENTE' ? 'text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full' : 'text-slate-500'">
                        {{ exp.prioridad }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-slate-600 font-medium text-sm">{{ exp.dias_transcurridos }}d</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-semibold px-2.5 py-1 rounded-full" [ngClass]="estadoColor(exp.estado_actual)">
                        {{ estadoLabel(exp.estado_actual) }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                      <button (click)="$event.stopPropagation(); seleccionarExpediente(exp)"
                        class="bg-sky-500 hover:bg-sky-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                        Revisar
                      </button>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- PANEL DE REVISIÓN -->
      @if (expedienteSeleccionado()) {
        <div class="bg-white rounded-3xl border border-slate-100 shadow-sm p-8 space-y-6">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-xl font-bold text-slate-800">Revisión: {{ expedienteSeleccionado()!.codigo_expediente }}</h2>
              <p class="text-sm text-slate-500 mt-1">{{ expedienteSeleccionado()!.empresa?.razon_social }}</p>
            </div>
            <button (click)="expedienteSeleccionado.set(null)" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <!-- INFO EXPEDIENTE -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            @for (campo of getCamposExpediente(expedienteSeleccionado()!); track campo.label) {
              <div class="bg-slate-50 rounded-xl p-4">
                <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide">{{ campo.label }}</p>
                <p class="text-sm font-bold text-slate-800 mt-1">{{ campo.valor }}</p>
              </div>
            }
          </div>

          <!-- DOCUMENTOS -->
          <div>
            <h3 class="font-bold text-slate-700 mb-4">Documentación Adjunta (tabla: expedientes_documentos)</h3>
            @if (documentos().length === 0) {
              <p class="text-sm text-slate-400 text-center py-6 bg-slate-50 rounded-xl">Cargando documentos...</p>
            }
            <div class="space-y-3">
              @for (doc of documentos(); track doc.id) {
                <div class="flex items-center justify-between p-4 rounded-xl border"
                  [ngClass]="{
                    'border-emerald-200 bg-emerald-50/50': doc.estado_validacion === 'APROBADO',
                    'border-rose-200 bg-rose-50/50': doc.estado_validacion === 'OBSERVADO',
                    'border-slate-200': doc.estado_validacion === 'PENDIENTE'
                  }">
                  <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center"
                      [ngClass]="{
                        'bg-emerald-100': doc.estado_validacion === 'APROBADO',
                        'bg-rose-100': doc.estado_validacion === 'OBSERVADO',
                        'bg-slate-100': doc.estado_validacion === 'PENDIENTE'
                      }">
                      <svg class="w-4 h-4"
                        [ngClass]="{
                          'text-emerald-600': doc.estado_validacion === 'APROBADO',
                          'text-rose-600': doc.estado_validacion === 'OBSERVADO',
                          'text-slate-500': doc.estado_validacion === 'PENDIENTE'
                        }"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-sm font-semibold text-slate-800">{{ doc.requisito?.nombre_requisito || 'Documento #' + doc.id }}</p>
                      <p class="text-xs text-slate-500">Subido: {{ formatFecha(doc.fecha_subida) }}</p>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3">
                    @if (doc.url_archivo) {
                      <a [href]="doc.url_archivo" target="_blank"
                        class="text-xs text-sky-600 hover:text-sky-800 font-medium flex items-center space-x-1">
                        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        <span>Ver</span>
                      </a>
                    }
                    <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                      [ngClass]="{
                        'bg-emerald-100 text-emerald-700': doc.estado_validacion === 'APROBADO',
                        'bg-rose-100 text-rose-700': doc.estado_validacion === 'OBSERVADO',
                        'bg-slate-100 text-slate-600': doc.estado_validacion === 'PENDIENTE'
                      }">
                      {{ doc.estado_validacion }}
                    </span>
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- PROVEÍDO -->
          <div [formGroup]="proveidoForm">
            <label class="block text-sm font-semibold text-slate-700 mb-2">Proveído / Comentario</label>
            <textarea formControlName="comentario" rows="3"
              class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 resize-none"
              placeholder="Ingrese el proveído o comentarios de recepción..."></textarea>
          </div>

          <!-- ACCIONES -->
          <div class="flex items-center justify-between pt-4 border-t border-slate-100">
            <div class="flex space-x-3">
              <button (click)="observar()" [disabled]="accionando()"
                class="flex items-center space-x-2 border border-amber-400 text-amber-700 hover:bg-amber-50 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                <span>Observar</span>
              </button>
              <button (click)="rechazar()" [disabled]="accionando()"
                class="flex items-center space-x-2 border border-rose-400 text-rose-700 hover:bg-rose-50 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                <span>Rechazar</span>
              </button>
            </div>
            <button (click)="derivarASDT()" [disabled]="accionando()"
              class="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-emerald-200 disabled:opacity-50">
              @if (accionando()) {
                <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              } @else {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              }
              <span>{{ accionando() ? 'Procesando...' : 'Derivar a SDT' }}</span>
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
export class RecepcionComponent implements OnInit {
  private expedienteService = inject(ExpedienteService);
  private documentoService = inject(DocumentoService);
  private fb = inject(FormBuilder);

  expedientesPendientes = signal<Expediente[]>([]);
  expedienteSeleccionado = signal<Expediente | null>(null);
  documentos = signal<ExpedienteDocumento[]>([]);
  cargando = signal(true);
  accionando = signal(false);

  proveidoForm = this.fb.group({
    comentario: ['', Validators.required],
  });

  ngOnInit(): void { this.cargarExpedientes(); }

  cargarExpedientes(): void {
    this.cargando.set(true);
    this.expedienteService.getAll({ estado: 'RECIBIDO' }).subscribe({
      next: (r) => { this.expedientesPendientes.set(r.data); this.cargando.set(false); },
      error: () => { this.expedientesPendientes.set(this.mockExpedientes()); this.cargando.set(false); },
    });
  }

  seleccionarExpediente(exp: Expediente): void {
    this.expedienteSeleccionado.set(exp);
    this.documentoService.getByExpediente(exp.id).subscribe({
      next: (d) => this.documentos.set(d),
      error: () => this.documentos.set(this.mockDocumentos(exp.id)),
    });
  }

  derivarASDT(): void {
    const exp = this.expedienteSeleccionado();
    if (!exp) return;
    this.accionando.set(true);
    this.expedienteService.derivar({
      expediente_id: exp.id,
      oficina_destino_id: 3,
      accion_realizada: 'DERIVADO',
      proveido_comentario: this.proveidoForm.get('comentario')?.value ?? '',
    }).subscribe({
      next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.cargarExpedientes(); },
      error: () => { this.accionando.set(false); alert('Simulación: Expediente derivado a SDT correctamente'); this.expedienteSeleccionado.set(null); this.cargarExpedientes(); },
    });
  }

  observar(): void {
    const exp = this.expedienteSeleccionado();
    if (!exp) return;
    this.accionando.set(true);
    this.expedienteService.observar(exp.id, this.proveidoForm.get('comentario')?.value ?? '').subscribe({
      next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.cargarExpedientes(); },
      error: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.cargarExpedientes(); },
    });
  }

  rechazar(): void {
    const exp = this.expedienteSeleccionado();
    if (!exp) return;
    if (!confirm('¿Confirma el rechazo del expediente?')) return;
    this.accionando.set(true);
    this.expedienteService.rechazar(exp.id, this.proveidoForm.get('comentario')?.value ?? '').subscribe({
      next: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.cargarExpedientes(); },
      error: () => { this.accionando.set(false); this.expedienteSeleccionado.set(null); this.cargarExpedientes(); },
    });
  }

  alertaColor(f: string): string { return (FLAG_ALERTA_COLOR as any)[f] ?? 'bg-slate-400'; }
  estadoColor(e: string): string { return (ESTADO_EXPEDIENTE_COLOR as any)[e] ?? 'bg-slate-100 text-slate-600'; }
  estadoLabel(e: string): string { return (ESTADO_EXPEDIENTE_LABEL as any)[e] ?? e; }

  formatFecha(f: string): string {
    return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  getCamposExpediente(exp: Expediente) {
    return [
      { label: 'Expediente', valor: exp.codigo_expediente },
      { label: 'Tipo', valor: exp.tipo_tramite },
      { label: 'Prioridad', valor: exp.prioridad },
      { label: 'Días transcurridos', valor: `${exp.dias_transcurridos} días` },
    ];
  }

  private mockExpedientes(): Expediente[] {
    return [
      { id: 1, codigo_expediente: 'HV-2026-0005', empresa_id: 1, ruta_id: 1, tipo_tramite: 'SUSTITUCION', estado_actual: 'RECIBIDO', oficina_actual_id: 2, path_archivo_expediente: null, prioridad: 'URGENTE', dias_transcurridos: 2, flag_alerta: 'VERDE', fecha_creacion: new Date(Date.now() - 2 * 86400000).toISOString(), fecha_actualizacion: new Date().toISOString(), fecha_finalizacion: null, empresa: { id: 1, ruc: '20501234567', razon_social: 'TRANS PUNO SAC', representante_legal: 'Juan Quispe', dni_representante: '12345678', direccion: 'Jr. Lima 123', celular: '951234567', correo_notificacion: 'info@transpuno.com' }, ruta: { id: 1, codigo_ruta: 'PUN-JUL-001', nombre_ruta: 'Puno – Juliaca', itinerario: null, estado_ruta: 'ACTIVA' } },
      { id: 2, codigo_expediente: 'HV-2026-0006', empresa_id: 2, ruta_id: 2, tipo_tramite: 'INCREMENTO', estado_actual: 'RECIBIDO', oficina_actual_id: 2, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 1, flag_alerta: 'VERDE', fecha_creacion: new Date(Date.now() - 86400000).toISOString(), fecha_actualizacion: new Date().toISOString(), fecha_finalizacion: null, empresa: { id: 2, ruc: '20601234567', razon_social: 'EMPRESA FLOTA PUNO EIRL', representante_legal: 'María Mamani', dni_representante: '87654321', direccion: 'Av. El Sol 456', celular: '952345678', correo_notificacion: 'contacto@flotapuno.com' }, ruta: { id: 2, codigo_ruta: 'PUN-LAM-002', nombre_ruta: 'Puno – Lampa', itinerario: null, estado_ruta: 'ACTIVA' } },
    ];
  }

  private mockDocumentos(expediente_id: number): ExpedienteDocumento[] {
    return [
      { id: 1, expediente_id, requisito_id: 1, url_archivo: null, estado_validacion: 'PENDIENTE', fecha_subida: new Date().toISOString(), usuario_validador_id: null, requisito: { id: 1, nombre_requisito: 'Solicitud dirigida al Director', es_obligatorio: true, descripcion: null } },
      { id: 2, expediente_id, requisito_id: 2, url_archivo: 'https://example.com/soat.pdf', estado_validacion: 'PENDIENTE', fecha_subida: new Date().toISOString(), usuario_validador_id: null, requisito: { id: 2, nombre_requisito: 'SOAT vigente', es_obligatorio: true, descripcion: null } },
      { id: 3, expediente_id, requisito_id: 3, url_archivo: 'https://example.com/citv.pdf', estado_validacion: 'PENDIENTE', fecha_subida: new Date().toISOString(), usuario_validador_id: null, requisito: { id: 3, nombre_requisito: 'CITV vigente', es_obligatorio: true, descripcion: null } },
      { id: 4, expediente_id, requisito_id: 4, url_archivo: 'https://example.com/voucher.pdf', estado_validacion: 'PENDIENTE', fecha_subida: new Date().toISOString(), usuario_validador_id: null, requisito: { id: 4, nombre_requisito: 'Voucher de pago TUPA', es_obligatorio: true, descripcion: null } },
    ];
  }
}
