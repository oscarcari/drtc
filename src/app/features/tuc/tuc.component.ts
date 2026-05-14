import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TucService } from '../../core/services/tuc.service';
import { TucEmision } from '../../core/models';

@Component({
  selector: 'app-tuc',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Emisión de TUC</h1>
          <p class="text-slate-500 mt-1">Tarjetas Únicas de Circulación emitidas por DRTC Puno</p>
        </div>
        <button class="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-emerald-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
          <span>Exportar Reporte</span>
        </button>
      </div>

      <!-- KPI CARDS -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div class="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mb-3">
            <svg class="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <p class="text-2xl font-bold text-slate-800">{{ totalEmitidas() }}</p>
          <p class="text-xs text-slate-500 mt-1">TUC Emitidas (total)</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div class="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center mb-3">
            <svg class="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </div>
          <p class="text-2xl font-bold text-slate-800">{{ emitidaEsteMes() }}</p>
          <p class="text-xs text-slate-500 mt-1">Emitidas este mes</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div class="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center mb-3">
            <svg class="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
          </div>
          <p class="text-2xl font-bold text-slate-800">{{ impresas() }}</p>
          <p class="text-xs text-slate-500 mt-1">Impresas</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div class="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center mb-3">
            <svg class="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <p class="text-2xl font-bold text-slate-800">{{ porVencer() }}</p>
          <p class="text-xs text-slate-500 mt-1">Por vencer (30 días)</p>
        </div>
      </div>

      <!-- BUSCADOR -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex flex-wrap gap-4">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por N° TUC, placa, expediente..."
          class="flex-1 min-w-[220px] px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}" />
        <select [(ngModel)]="filtroImpresion" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todos los estados</option>
          <option value="true">Impresa</option>
          <option value="false">Sin imprimir</option>
        </select>
      </div>

      <!-- TABLA TUC -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">N° TUC</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Vehículo</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Expediente</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Resolución</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Emisión</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Vencimiento</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3,4]; track i) {
                  <tr>
                    @for (j of [1,2,3,4,5,6,7,8]; track j) {
                      <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td>
                    }
                  </tr>
                }
              } @else if (tucFiltradas().length === 0) {
                <tr>
                  <td colspan="8" class="px-6 py-16 text-center">
                    <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p class="text-slate-400 font-medium">Sin TUC emitidas</p>
                  </td>
                </tr>
              } @else {
                @for (tuc of tucFiltradas(); track tuc.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4">
                      <span class="font-bold font-mono text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-1 rounded-lg text-xs">{{ tuc.numero_tuc }}</span>
                    </td>
                    <td class="px-6 py-4">
                      <p class="font-bold text-slate-800 font-mono text-xs">{{ tuc.vehiculo?.placa || '—' }}</p>
                      <p class="text-xs text-slate-500">{{ tuc.vehiculo?.marca }} {{ tuc.vehiculo?.modelo }}</p>
                    </td>
                    <td class="px-6 py-4 font-mono text-xs text-slate-600">{{ tuc.expediente?.codigo_expediente || '—' }}</td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ tuc.resolucion?.numero_res || '—' }}</td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ formatFecha(tuc.fecha_emision) }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-medium" [ngClass]="esVigente(tuc.fecha_vencimiento) ? 'text-emerald-600' : 'text-rose-600'">
                        {{ formatFecha(tuc.fecha_vencimiento) }}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center space-x-2">
                        <div class="w-2 h-2 rounded-full" [ngClass]="tuc.estado_impresion ? 'bg-emerald-500' : 'bg-amber-400'"></div>
                        <span class="text-xs font-semibold" [ngClass]="tuc.estado_impresion ? 'text-emerald-700' : 'text-amber-700'">
                          {{ tuc.estado_impresion ? 'Impresa' : 'Sin imprimir' }}
                        </span>
                      </div>
                      @if (!esVigente(tuc.fecha_vencimiento)) {
                        <span class="text-xs text-rose-500 font-medium">Vencida</span>
                      }
                    </td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button (click)="descargarTuc(tuc)"
                          class="flex items-center space-x-1.5 bg-sky-500 hover:bg-sky-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                          <span>PDF</span>
                        </button>
                        @if (!tuc.estado_impresion) {
                          <button (click)="registrarImpresion(tuc)"
                            class="flex items-center space-x-1.5 bg-violet-500 hover:bg-violet-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
                            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                            <span>Imprimir</span>
                          </button>
                        }
                      </div>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
        @if (tucFiltradas().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
            <p class="text-xs text-slate-500">{{ tucFiltradas().length }} TUC encontradas</p>
            <p class="text-xs text-slate-500">{{ impresas() }} impresas · {{ totalEmitidas() - impresas() }} pendientes</p>
          </div>
        }
      </div>

    </div>
  `,
  styles: [`
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
  `]
})
export class TucComponent implements OnInit {
  private tucService = inject(TucService);

  tucs = signal<TucEmision[]>([]);
  tucFiltradas = signal<TucEmision[]>([]);
  cargando = signal(true);

  busqueda = '';
  filtroImpresion = '';

  totalEmitidas = signal(0);
  emitidaEsteMes = signal(0);
  impresas = signal(0);
  porVencer = signal(0);

  ngOnInit(): void {
    this.cargarTucs();
  }

  cargarTucs(): void {
    this.cargando.set(true);
    this.tucService.getAll().subscribe({
      next: (t) => { this.tucs.set(t); this.tucFiltradas.set(t); this.calcularKpis(t); this.cargando.set(false); },
      error: () => { const m = this.mockTucs(); this.tucs.set(m); this.tucFiltradas.set(m); this.calcularKpis(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    let r = this.tucs();
    if (this.busqueda) {
      const q = this.busqueda.toLowerCase();
      r = r.filter((t) =>
        t.numero_tuc.toLowerCase().includes(q) ||
        (t.vehiculo?.placa ?? '').toLowerCase().includes(q) ||
        (t.expediente?.codigo_expediente ?? '').toLowerCase().includes(q)
      );
    }
    if (this.filtroImpresion !== '') {
      const val = this.filtroImpresion === 'true';
      r = r.filter((t) => t.estado_impresion === val);
    }
    this.tucFiltradas.set(r);
  }

  descargarTuc(tuc: TucEmision): void {
    this.tucService.descargar(tuc.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `TUC-${tuc.numero_tuc}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => alert(`Simulación: descargando TUC-${tuc.numero_tuc}.pdf`),
    });
  }

  registrarImpresion(tuc: TucEmision): void {
    this.tucService.registrarImpresion(tuc.id).subscribe({
      next: () => this.cargarTucs(),
      error: () => {
        const updated = this.tucs().map((t) => t.id === tuc.id ? { ...t, estado_impresion: true, fecha_impresion: new Date().toISOString() } : t);
        this.tucs.set(updated);
        this.filtrar();
        this.calcularKpis(updated);
      },
    });
  }

  esVigente(fecha: string): boolean {
    return new Date(fecha) > new Date();
  }

  formatFecha(f: string): string {
    return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  private calcularKpis(t: TucEmision[]): void {
    const hoy = new Date();
    const mesActual = hoy.getMonth();
    const anioActual = hoy.getFullYear();
    const en30Dias = new Date(); en30Dias.setDate(en30Dias.getDate() + 30);

    this.totalEmitidas.set(t.length);
    this.emitidaEsteMes.set(t.filter((x) => { const d = new Date(x.fecha_emision); return d.getMonth() === mesActual && d.getFullYear() === anioActual; }).length);
    this.impresas.set(t.filter((x) => x.estado_impresion).length);
    this.porVencer.set(t.filter((x) => { const d = new Date(x.fecha_vencimiento); return d > hoy && d <= en30Dias; }).length);
  }

  private mockTucs(): TucEmision[] {
    return [
      { id: 1, vehiculo_id: 1, resolucion_id: 1, expediente_id: 1, numero_tuc: 'TUC-2026-0001', fecha_emision: '2026-01-20', fecha_vencimiento: '2027-01-20', estado_impresion: true, fecha_impresion: '2026-01-21T10:00:00Z', vehiculo: { id: 1, expediente_id: 1, placa: 'Z1A-856', vin: null, marca: 'TOYOTA', modelo: 'Coaster', anio_fabricacion: 2019, color: 'BLANCO', categoria: 'M2' }, resolucion: { id: 1, expediente_id: 1, numero_res: 'RDR-0001-2026-GRP/DRTC', fecha_emision: '2026-01-18T09:00:00Z', firmado_por: 6, url_pdf: null, hash_verificacion: null }, expediente: { id: 1, codigo_expediente: 'HV-2026-0001', empresa_id: 1, ruta_id: 1, tipo_tramite: 'SUSTITUCION', estado_actual: 'FINALIZADO', oficina_actual_id: null, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 30, flag_alerta: 'VERDE', fecha_creacion: '2025-12-20T08:00:00Z', fecha_actualizacion: '2026-01-20T16:00:00Z', fecha_finalizacion: '2026-01-20T16:00:00Z' } },
      { id: 2, vehiculo_id: 3, resolucion_id: 2, expediente_id: 2, numero_tuc: 'TUC-2026-0002', fecha_emision: '2026-02-10', fecha_vencimiento: '2027-02-10', estado_impresion: false, fecha_impresion: null, vehiculo: { id: 3, expediente_id: 2, placa: 'W5C-319', vin: null, marca: 'VOLKSWAGEN', modelo: 'Crafter', anio_fabricacion: 2021, color: 'AZUL', categoria: 'M3' }, resolucion: { id: 2, expediente_id: 2, numero_res: 'RDR-0002-2026-GRP/DRTC', fecha_emision: '2026-02-08T09:00:00Z', firmado_por: 6, url_pdf: null, hash_verificacion: null }, expediente: { id: 2, codigo_expediente: 'HV-2026-0002', empresa_id: 2, ruta_id: 2, tipo_tramite: 'INCREMENTO', estado_actual: 'FINALIZADO', oficina_actual_id: null, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 40, flag_alerta: 'VERDE', fecha_creacion: '2025-12-30T08:00:00Z', fecha_actualizacion: '2026-02-10T16:00:00Z', fecha_finalizacion: '2026-02-10T16:00:00Z' } },
    ];
  }
}
