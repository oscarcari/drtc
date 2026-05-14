import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ResolucionService } from '../../core/services/resolucion.service';
import { Resolucion } from '../../core/models';

@Component({
  selector: 'app-resoluciones-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Resoluciones Emitidas</h1>
          <p class="text-slate-500 mt-1">Registro de resoluciones de habilitación — tabla: resoluciones</p>
        </div>
      </div>

      <!-- BUSCADOR -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por N° resolución o expediente..."
          class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}" />
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">N° Resolución</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Expediente</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Empresa</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Firmante</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Emisión</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Hash / QR</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Descargar</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (resolucionesFiltradas().length === 0) {
                <tr>
                  <td colspan="7" class="px-6 py-16 text-center">
                    <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p class="text-slate-400 font-medium">Sin resoluciones emitidas</p>
                  </td>
                </tr>
              } @else {
                @for (res of resolucionesFiltradas(); track res.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4">
                      <span class="font-bold font-mono text-violet-700 text-xs bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg">{{ res.numero_res }}</span>
                    </td>
                    <td class="px-6 py-4 font-mono text-xs text-sky-700">{{ res.expediente?.codigo_expediente || 'EXP-' + res.expediente_id }}</td>
                    <td class="px-6 py-4">
                      <p class="text-sm font-semibold text-slate-800">{{ res.expediente?.empresa?.razon_social || '—' }}</p>
                      <p class="text-xs text-slate-400">{{ res.expediente?.tipo_tramite }}</p>
                    </td>
                    <td class="px-6 py-4 text-slate-600 text-xs">{{ res.firmante?.nombre_completo || 'Director DRTC' }}</td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ formatFecha(res.fecha_emision) }}</td>
                    <td class="px-6 py-4">
                      @if (res.hash_verificacion) {
                        <span class="font-mono text-xs text-slate-400 truncate max-w-[100px] block">{{ res.hash_verificacion.substring(0, 12) }}...</span>
                      } @else {
                        <span class="text-slate-300 text-xs">Sin hash</span>
                      }
                    </td>
                    <td class="px-6 py-4 text-right">
                      @if (res.url_pdf) {
                        <a [href]="res.url_pdf" target="_blank"
                          class="text-xs text-sky-600 hover:text-sky-800 font-semibold flex items-center justify-end space-x-1">
                          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                          <span>PDF</span>
                        </a>
                      } @else {
                        <button (click)="descargarPdf(res)"
                          class="text-xs text-slate-400 hover:text-sky-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 ml-auto">
                          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                          <span>Generar</span>
                        </button>
                      }
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
        @if (resolucionesFiltradas().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100">
            <p class="text-xs text-slate-500">{{ resolucionesFiltradas().length }} resoluciones emitidas</p>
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
export class ResolucionesListComponent implements OnInit {
  private resolucionService = inject(ResolucionService);

  resoluciones = signal<Resolucion[]>([]);
  resolucionesFiltradas = signal<Resolucion[]>([]);
  cargando = signal(true);
  busqueda = '';

  ngOnInit(): void {
    this.resolucionService.getAll().subscribe({
      next: (r) => { this.resoluciones.set(r); this.resolucionesFiltradas.set(r); this.cargando.set(false); },
      error: () => { const m = this.mockResoluciones(); this.resoluciones.set(m); this.resolucionesFiltradas.set(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    if (!this.busqueda) { this.resolucionesFiltradas.set(this.resoluciones()); return; }
    const q = this.busqueda.toLowerCase();
    this.resolucionesFiltradas.set(this.resoluciones().filter((r) =>
      r.numero_res.toLowerCase().includes(q) ||
      (r.expediente?.codigo_expediente ?? '').toLowerCase().includes(q)
    ));
  }

  descargarPdf(res: Resolucion): void {
    this.resolucionService.descargarPdf(res.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${res.numero_res}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => alert(`Simulación: descargando ${res.numero_res}.pdf`),
    });
  }

  formatFecha(f: string): string { return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }); }

  private mockResoluciones(): Resolucion[] {
    return [
      { id: 1, expediente_id: 1, numero_res: 'RDR-0001-2026-GRP/DRTC', fecha_emision: '2026-01-20T16:00:00Z', firmado_por: 6, url_pdf: null, hash_verificacion: 'a1b2c3d4e5f6789012345678901234567890abcd', expediente: { id: 1, codigo_expediente: 'HV-2026-0001', tipo_tramite: 'SUSTITUCION', empresa: { id: 1, razon_social: 'TRANS PUNO SAC' } } as any },
      { id: 2, expediente_id: 2, numero_res: 'RDR-0002-2026-GRP/DRTC', fecha_emision: '2026-02-10T14:30:00Z', firmado_por: 6, url_pdf: null, hash_verificacion: 'b2c3d4e5f6789012345678901234567890bcde12', expediente: { id: 2, codigo_expediente: 'HV-2026-0002', tipo_tramite: 'INCREMENTO', empresa: { id: 2, razon_social: 'EMPRESA FLOTA PUNO EIRL' } } as any },
    ];
  }
}
