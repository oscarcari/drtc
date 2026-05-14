import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { OficinaService } from '../../core/services/oficina.service';
import { Oficina, ConfiguracionPlazo } from '../../core/models';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div>
        <h1 class="text-3xl font-bold text-slate-800">Configuración del Sistema</h1>
        <p class="text-slate-500 mt-1">Oficinas del flujo y plazos de tramitación — tablas: oficinas, configuracion_plazos</p>
      </div>

      <!-- TABS -->
      <div class="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button (click)="tabActivo.set('oficinas')"
          class="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
          [ngClass]="tabActivo() === 'oficinas' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'">
          Oficinas
        </button>
        <button (click)="tabActivo.set('plazos')"
          class="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
          [ngClass]="tabActivo() === 'plazos' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'">
          Plazos de Tramitación
        </button>
      </div>

      <!-- TAB: OFICINAS -->
      @if (tabActivo() === 'oficinas') {
        <div class="space-y-4">
          <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 class="font-bold text-slate-800">Oficinas del Flujo BPM</h2>
              <p class="text-xs text-slate-500">El flujo de derivación sigue el orden indicado</p>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-100">
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Orden</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Código</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre de Oficina</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rol Asignado</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50">
                  @if (cargandoOficinas()) {
                    @for (i of [1,2,3,4,5,6]; track i) {
                      <tr>@for (j of [1,2,3,4]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                    }
                  } @else {
                    @for (of of oficinas(); track of.id) {
                      <tr class="hover:bg-slate-50/50">
                        <td class="px-6 py-4">
                          <div class="w-7 h-7 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex items-center justify-center">{{ of.orden_flujo }}</div>
                        </td>
                        <td class="px-6 py-4"><span class="font-mono text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">{{ of.codigo_oficina }}</span></td>
                        <td class="px-6 py-4 font-semibold text-slate-800">{{ of.nombre_oficina }}</td>
                        <td class="px-6 py-4 text-xs text-slate-500">{{ rolPorCodigo(of.codigo_oficina) }}</td>
                      </tr>
                    }
                  }
                </tbody>
              </table>
            </div>
          </div>

          <!-- DIAGRAMA FLUJO -->
          <div class="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8">
            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Diagrama de Flujo BPM</p>
            <div class="flex items-center space-x-2 flex-wrap gap-y-3">
              @for (of of oficinas(); track of.id; let last = $last) {
                <div class="flex items-center">
                  <div class="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-center">
                    <p class="text-xs font-bold text-sky-400">{{ of.codigo_oficina }}</p>
                    <p class="text-xs text-slate-300 mt-0.5 max-w-[90px] leading-tight">{{ of.nombre_oficina }}</p>
                  </div>
                  @if (!last) {
                    <svg class="w-5 h-5 text-slate-500 mx-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      }

      <!-- TAB: PLAZOS -->
      @if (tabActivo() === 'plazos') {
        <div class="space-y-6">
          <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 class="font-bold text-slate-800">Plazos por Oficina y Trámite</h2>
              <button (click)="abrirModalPlazo()"
                class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
                <span>Nuevo Plazo</span>
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-100">
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Oficina</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Trámite</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Plazo (días)</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Alerta Amarilla</th>
                    <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Alerta Roja</th>
                    <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50">
                  @if (cargandoPlazos()) {
                    @for (i of [1,2,3]; track i) {
                      <tr>@for (j of [1,2,3,4,5,6]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                    }
                  } @else if (plazos().length === 0) {
                    <tr><td colspan="6" class="px-6 py-16 text-center text-slate-400">Sin configuración de plazos</td></tr>
                  } @else {
                    @for (p of plazos(); track p.id) {
                      <tr class="hover:bg-slate-50/50 transition-colors group">
                        <td class="px-6 py-4 text-sm font-semibold text-slate-800">{{ p.oficina?.nombre_oficina || 'Oficina ' + p.oficina_id }}</td>
                        <td class="px-6 py-4">
                          <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                            [ngClass]="p.tipo_tramite === 'INCREMENTO' ? 'bg-sky-100 text-sky-700' : p.tipo_tramite === 'SUSTITUCION' ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-600'">
                            {{ p.tipo_tramite }}
                          </span>
                        </td>
                        <td class="px-6 py-4">
                          <span class="text-sm font-bold text-slate-800">{{ p.plazo_dias }}</span>
                          <span class="text-xs text-slate-400 ml-1">días hábiles</span>
                        </td>
                        <td class="px-6 py-4">
                          <span class="text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">≥ {{ p.alerta_amarilla_dias }} días</span>
                        </td>
                        <td class="px-6 py-4">
                          <span class="text-xs font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">≥ {{ p.alerta_roja_dias }} días</span>
                        </td>
                        <td class="px-6 py-4 text-right">
                          <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button (click)="editarPlazo(p)" class="text-xs text-sky-600 hover:text-sky-800 font-semibold">Editar</button>
                            <span class="text-slate-200">|</span>
                            <button (click)="eliminarPlazo(p)" class="text-xs text-rose-500 hover:text-rose-700 font-semibold">Eliminar</button>
                          </div>
                        </td>
                      </tr>
                    }
                  }
                </tbody>
              </table>
            </div>
          </div>

          <!-- INFO ALERTAS -->
          <div class="grid grid-cols-3 gap-4">
            <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
              <div class="flex items-center space-x-2 mb-2">
                <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                <p class="text-sm font-bold text-emerald-700">VERDE — En plazo</p>
              </div>
              <p class="text-xs text-emerald-600">Expediente dentro del tiempo establecido. Sin alerta.</p>
            </div>
            <div class="bg-amber-50 border border-amber-200 rounded-2xl p-5">
              <div class="flex items-center space-x-2 mb-2">
                <div class="w-3 h-3 rounded-full bg-amber-500"></div>
                <p class="text-sm font-bold text-amber-700">AMARILLO — Próximo a vencer</p>
              </div>
              <p class="text-xs text-amber-600">Se cumplió el umbral de alerta amarilla. Requiere atención.</p>
            </div>
            <div class="bg-rose-50 border border-rose-200 rounded-2xl p-5">
              <div class="flex items-center space-x-2 mb-2">
                <div class="w-3 h-3 rounded-full bg-rose-500"></div>
                <p class="text-sm font-bold text-rose-700">ROJO — Plazo vencido</p>
              </div>
              <p class="text-xs text-rose-600">Expediente excedió el plazo máximo establecido.</p>
            </div>
          </div>
        </div>
      }
    </div>

    <!-- MODAL PLAZO -->
    @if (mostrarModalPlazo()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-slate-800">{{ editandoPlazo() ? 'Editar Plazo' : 'Nuevo Plazo' }}</h3>
            <button (click)="cerrarModalPlazo()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form [formGroup]="plazoForm" (ngSubmit)="guardarPlazo()" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Oficina <span class="text-rose-500">*</span></label>
                <select formControlName="oficina_id"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="">Seleccionar</option>
                  @for (of of oficinas(); track of.id) {
                    <option [value]="of.id">{{ of.nombre_oficina }}</option>
                  }
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Tipo Trámite <span class="text-rose-500">*</span></label>
                <select formControlName="tipo_tramite"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="">Seleccionar</option>
                  <option value="SUSTITUCION">Sustitución</option>
                  <option value="INCREMENTO">Incremento</option>
                  <option value="AMBOS">Ambos</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Plazo (días hábiles) <span class="text-rose-500">*</span></label>
                <input formControlName="plazo_dias" type="number" min="1"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Alerta Amarilla (días) <span class="text-rose-500">*</span></label>
                <input formControlName="alerta_amarilla_dias" type="number" min="1"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div class="col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Alerta Roja (días) <span class="text-rose-500">*</span></label>
                <input formControlName="alerta_roja_dias" type="number" min="1"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
            </div>
            <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button type="button" (click)="cerrarModalPlazo()"
                class="px-5 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancelar</button>
              <button type="submit" [disabled]="plazoForm.invalid || guardandoPlazo()"
                class="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-sm font-semibold disabled:opacity-50">
                {{ guardandoPlazo() ? 'Guardando...' : (editandoPlazo() ? 'Actualizar' : 'Crear') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [`
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
  `]
})
export class ConfiguracionComponent implements OnInit {
  private oficinaService = inject(OficinaService);
  private fb = inject(FormBuilder);

  tabActivo = signal<'oficinas' | 'plazos'>('oficinas');
  oficinas = signal<Oficina[]>([]);
  plazos = signal<ConfiguracionPlazo[]>([]);
  cargandoOficinas = signal(true);
  cargandoPlazos = signal(true);
  mostrarModalPlazo = signal(false);
  editandoPlazo = signal<ConfiguracionPlazo | null>(null);
  guardandoPlazo = signal(false);

  plazoForm = this.fb.group({
    oficina_id: ['', Validators.required],
    tipo_tramite: ['', Validators.required],
    plazo_dias: [5, [Validators.required, Validators.min(1)]],
    alerta_amarilla_dias: [3, [Validators.required, Validators.min(1)]],
    alerta_roja_dias: [5, [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {
    this.oficinaService.getOficinas().subscribe({
      next: (o) => { this.oficinas.set(o.sort((a, b) => (a.orden_flujo ?? 0) - (b.orden_flujo ?? 0))); this.cargandoOficinas.set(false); },
      error: () => { this.oficinas.set(this.mockOficinas()); this.cargandoOficinas.set(false); },
    });
    this.oficinaService.getConfiguracionPlazos().subscribe({
      next: (p) => { this.plazos.set(p); this.cargandoPlazos.set(false); },
      error: () => { this.plazos.set(this.mockPlazos()); this.cargandoPlazos.set(false); },
    });
  }

  abrirModalPlazo(): void {
    this.editandoPlazo.set(null);
    this.plazoForm.reset({ plazo_dias: 5, alerta_amarilla_dias: 3, alerta_roja_dias: 5 });
    this.mostrarModalPlazo.set(true);
  }

  editarPlazo(p: ConfiguracionPlazo): void {
    this.editandoPlazo.set(p);
    this.plazoForm.patchValue({ oficina_id: String(p.oficina_id), tipo_tramite: p.tipo_tramite, plazo_dias: p.plazo_dias, alerta_amarilla_dias: p.alerta_amarilla_dias, alerta_roja_dias: p.alerta_roja_dias });
    this.mostrarModalPlazo.set(true);
  }

  cerrarModalPlazo(): void { this.mostrarModalPlazo.set(false); this.editandoPlazo.set(null); }

  guardarPlazo(): void {
    if (this.plazoForm.invalid) return;
    this.guardandoPlazo.set(true);
    const val = this.plazoForm.getRawValue() as any;
    val.oficina_id = Number(val.oficina_id);
    const obs = this.editandoPlazo()
      ? this.oficinaService.updateConfiguracion(this.editandoPlazo()!.id, val)
      : this.oficinaService.createConfiguracion(val);
    obs.subscribe({ next: () => { this.guardandoPlazo.set(false); this.cerrarModalPlazo(); this.ngOnInit(); }, error: () => { this.guardandoPlazo.set(false); this.cerrarModalPlazo(); this.ngOnInit(); } });
  }

  eliminarPlazo(p: ConfiguracionPlazo): void {
    if (!confirm('¿Eliminar esta configuración de plazo?')) return;
    this.oficinaService.deleteConfiguracion(p.id).subscribe({ next: () => this.ngOnInit(), error: () => this.ngOnInit() });
  }

  rolPorCodigo(codigo: string): string {
    const map: Record<string, string> = { TD: 'Rol: TD', SDT: 'Rol: SDT', DCT: 'Rol: DCT', OAJ: 'Rol: OAJ', DRTC: 'Rol: DRTC', ADMIN: 'Rol: ADMIN', ADMIN_EXT: 'Rol: ADMINISTRADO' };
    return map[codigo] ?? '—';
  }

  private mockOficinas(): Oficina[] {
    return [
      { id: 1, nombre_oficina: 'Mesa de Partes (Externo)', codigo_oficina: 'ADMIN_EXT', orden_flujo: 1 },
      { id: 2, nombre_oficina: 'Trámite Documentario', codigo_oficina: 'TD', orden_flujo: 2 },
      { id: 3, nombre_oficina: 'Sub-Dirección de Transporte', codigo_oficina: 'SDT', orden_flujo: 3 },
      { id: 4, nombre_oficina: 'Dirección de Circulación y Transporte', codigo_oficina: 'DCT', orden_flujo: 4 },
      { id: 5, nombre_oficina: 'Oficina de Asesoría Jurídica', codigo_oficina: 'OAJ', orden_flujo: 5 },
      { id: 6, nombre_oficina: 'DRTC - Dirección Regional', codigo_oficina: 'DRTC', orden_flujo: 6 },
    ];
  }

  private mockPlazos(): ConfiguracionPlazo[] {
    const ofs = this.mockOficinas();
    return [
      { id: 1, oficina_id: 2, tipo_tramite: 'AMBOS', plazo_dias: 2, alerta_amarilla_dias: 1, alerta_roja_dias: 2, oficina: ofs[1] },
      { id: 2, oficina_id: 3, tipo_tramite: 'SUSTITUCION', plazo_dias: 10, alerta_amarilla_dias: 7, alerta_roja_dias: 10, oficina: ofs[2] },
      { id: 3, oficina_id: 3, tipo_tramite: 'INCREMENTO', plazo_dias: 15, alerta_amarilla_dias: 10, alerta_roja_dias: 15, oficina: ofs[2] },
      { id: 4, oficina_id: 4, tipo_tramite: 'AMBOS', plazo_dias: 5, alerta_amarilla_dias: 3, alerta_roja_dias: 5, oficina: ofs[3] },
      { id: 5, oficina_id: 5, tipo_tramite: 'AMBOS', plazo_dias: 7, alerta_amarilla_dias: 5, alerta_roja_dias: 7, oficina: ofs[4] },
      { id: 6, oficina_id: 6, tipo_tramite: 'AMBOS', plazo_dias: 3, alerta_amarilla_dias: 2, alerta_roja_dias: 3, oficina: ofs[5] },
    ] as any;
  }
}
