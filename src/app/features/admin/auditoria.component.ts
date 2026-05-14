import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LogService } from '../../core/services/log.service';
import { LogSistema } from '../../core/models';

@Component({
  selector: 'app-auditoria',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Auditoría del Sistema</h1>
          <p class="text-slate-500 mt-1">Bitácora de acciones de usuarios — tabla: logs_sistema</p>
        </div>
        <div class="flex items-center space-x-3">
          <div class="bg-slate-100 rounded-xl px-4 py-2 text-center">
            <p class="text-xs text-slate-500 font-semibold">Registros cargados</p>
            <p class="text-xl font-bold text-slate-800">{{ logs().length }}</p>
          </div>
        </div>
      </div>

      <!-- FILTROS -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center space-x-4 flex-wrap gap-y-3">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por usuario, acción o tabla..."
          class="flex-1 min-w-[200px] px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}" />
        <select [(ngModel)]="filtroAccion" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todas las acciones</option>
          <option value="CREATE">CREATE</option>
          <option value="UPDATE">UPDATE</option>
          <option value="DELETE">DELETE</option>
          <option value="LOGIN">LOGIN</option>
          <option value="LOGOUT">LOGOUT</option>
          <option value="DERIVAR">DERIVAR</option>
          <option value="FIRMAR">FIRMAR</option>
        </select>
        <input [(ngModel)]="filtroFecha" (ngModelChange)="filtrar()" type="date"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
          [ngModelOptions]="{standalone: true}" />
        <button (click)="limpiarFiltros()"
          class="px-4 py-2.5 border border-slate-200 text-slate-500 rounded-xl text-sm hover:bg-slate-50">
          Limpiar
        </button>
      </div>

      <!-- TABLA LOGS -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Timestamp</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Usuario</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acción</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tabla</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Registro</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">IP</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Detalle</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3,4,5]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (logsFiltrados().length === 0) {
                <tr>
                  <td colspan="7" class="px-6 py-16 text-center">
                    <svg class="w-10 h-10 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <p class="text-slate-400">Sin registros para los filtros seleccionados</p>
                  </td>
                </tr>
              } @else {
                @for (log of logsFiltrados(); track log.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors">
                    <td class="px-6 py-3 text-xs font-mono text-slate-500 whitespace-nowrap">{{ formatTimestamp(log.timestamp) }}</td>
                    <td class="px-6 py-3">
                      <p class="text-xs font-semibold text-slate-800">{{ log.usuario?.nombre_completo || 'Sistema' }}</p>
                      <p class="text-xs text-slate-400">{{ log.usuario?.username }}</p>
                    </td>
                    <td class="px-6 py-3">
                      <span class="text-xs font-bold px-2 py-1 rounded-md font-mono"
                        [ngClass]="accionColor(log.accion)">
                        {{ log.accion }}
                      </span>
                    </td>
                    <td class="px-6 py-3 font-mono text-xs text-slate-600">{{ log.tabla_afectada || '—' }}</td>
                    <td class="px-6 py-3 font-mono text-xs text-slate-400">{{ log.registro_id ?? '—' }}</td>
                    <td class="px-6 py-3 font-mono text-xs text-slate-400">{{ log.ip_address || '—' }}</td>
                    <td class="px-6 py-3 text-xs text-slate-500 max-w-[200px] truncate" [title]="log.detalle || ''">{{ log.detalle || '—' }}</td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
        @if (logsFiltrados().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
            <p class="text-xs text-slate-500">{{ logsFiltrados().length }} de {{ logs().length }} registros</p>
            <button (click)="cargarMas()" [disabled]="cargando()"
              class="text-xs text-sky-600 hover:text-sky-800 font-semibold disabled:opacity-50">
              Cargar más registros
            </button>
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
export class AuditoriaComponent implements OnInit {
  private logService = inject(LogService);

  logs = signal<LogSistema[]>([]);
  logsFiltrados = signal<LogSistema[]>([]);
  cargando = signal(true);
  pagina = 1;

  busqueda = '';
  filtroAccion = '';
  filtroFecha = '';

  ngOnInit(): void { this.cargarLogs(); }

  cargarLogs(): void {
    this.cargando.set(true);
    this.logService.getAll({ page: this.pagina, limit: 50 }).subscribe({
      next: (r) => { this.logs.set(r.data); this.logsFiltrados.set(r.data); this.cargando.set(false); },
      error: () => { const m = this.mockLogs(); this.logs.set(m); this.logsFiltrados.set(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    let lista = this.logs();
    if (this.busqueda) {
      const q = this.busqueda.toLowerCase();
      lista = lista.filter(l =>
        (l.usuario?.nombre_completo ?? '').toLowerCase().includes(q) ||
        (l.accion ?? '').toLowerCase().includes(q) ||
        (l.tabla_afectada ?? '').toLowerCase().includes(q) ||
        (l.detalle ?? '').toLowerCase().includes(q)
      );
    }
    if (this.filtroAccion) lista = lista.filter(l => l.accion === this.filtroAccion);
    if (this.filtroFecha) lista = lista.filter(l => l.timestamp.startsWith(this.filtroFecha));
    this.logsFiltrados.set(lista);
  }

  limpiarFiltros(): void { this.busqueda = ''; this.filtroAccion = ''; this.filtroFecha = ''; this.filtrar(); }

  cargarMas(): void { this.pagina++; this.cargarLogs(); }

  formatTimestamp(t: string): string {
    const d = new Date(t);
    return d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  accionColor(accion: string): string {
    const map: Record<string, string> = {
      CREATE: 'bg-emerald-100 text-emerald-700', UPDATE: 'bg-sky-100 text-sky-700',
      DELETE: 'bg-rose-100 text-rose-700', LOGIN: 'bg-violet-100 text-violet-700',
      LOGOUT: 'bg-slate-100 text-slate-600', DERIVAR: 'bg-amber-100 text-amber-700',
      FIRMAR: 'bg-indigo-100 text-indigo-700',
    };
    return map[accion] ?? 'bg-slate-100 text-slate-600';
  }

  private mockLogs(): LogSistema[] {
    const now = new Date();
    const ts = (minAgo: number) => new Date(now.getTime() - minAgo * 60000).toISOString();
    return [
      { id: 1, usuario_id: 1, accion: 'LOGIN', tabla_afectada: null, registro_id: null, detalle: 'Inicio de sesión exitoso', ip_address: '192.168.1.10', timestamp: ts(2), usuario: { id: 1, nombre_completo: 'Administrador Sistema', username: 'admin' } as any },
      { id: 2, usuario_id: 2, accion: 'CREATE', tabla_afectada: 'expedientes', registro_id: 12, detalle: 'Nuevo expediente HV-2026-0012', ip_address: '192.168.1.20', timestamp: ts(15), usuario: { id: 2, nombre_completo: 'Carlos Quispe Mamani', username: 'cquispe' } as any },
      { id: 3, usuario_id: 2, accion: 'DERIVAR', tabla_afectada: 'historial_movimientos', registro_id: 45, detalle: 'Expediente HV-2026-0012 derivado a SDT', ip_address: '192.168.1.20', timestamp: ts(14), usuario: { id: 2, nombre_completo: 'Carlos Quispe Mamani', username: 'cquispe' } as any },
      { id: 4, usuario_id: 3, accion: 'UPDATE', tabla_afectada: 'expedientes', registro_id: 12, detalle: 'Estado actualizado a EN_EVALUACION', ip_address: '192.168.1.30', timestamp: ts(10), usuario: { id: 3, nombre_completo: 'Ana Flores Torres', username: 'aflores' } as any },
      { id: 5, usuario_id: 5, accion: 'CREATE', tabla_afectada: 'resoluciones', registro_id: 8, detalle: 'Resolución RDR-0008-2026-GRP/DRTC generada', ip_address: '192.168.1.60', timestamp: ts(5), usuario: { id: 5, nombre_completo: 'Director DRTC', username: 'director' } as any },
      { id: 6, usuario_id: 5, accion: 'FIRMAR', tabla_afectada: 'resoluciones', registro_id: 8, detalle: 'Resolución firmada digitalmente', ip_address: '192.168.1.60', timestamp: ts(4), usuario: { id: 5, nombre_completo: 'Director DRTC', username: 'director' } as any },
      { id: 7, usuario_id: 1, accion: 'DELETE', tabla_afectada: 'pagos_tupa', registro_id: 3, detalle: 'Pago invalidado por duplicado', ip_address: '192.168.1.10', timestamp: ts(60), usuario: { id: 1, nombre_completo: 'Administrador Sistema', username: 'admin' } as any },
      { id: 8, usuario_id: 2, accion: 'LOGOUT', tabla_afectada: null, registro_id: null, detalle: 'Cierre de sesión', ip_address: '192.168.1.20', timestamp: ts(1), usuario: { id: 2, nombre_completo: 'Carlos Quispe Mamani', username: 'cquispe' } as any },
    ];
  }
}
