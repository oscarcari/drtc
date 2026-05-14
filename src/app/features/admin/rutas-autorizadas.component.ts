import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RutaService } from '../../core/services/ruta.service';
import { RutaAutorizada } from '../../core/models';

@Component({
  selector: 'app-rutas-autorizadas',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Rutas Autorizadas</h1>
          <p class="text-slate-500 mt-1">Catálogo de rutas de transporte — tabla: rutas_autorizadas</p>
        </div>
        <button (click)="abrirModalCrear()"
          class="flex items-center space-x-2 bg-teal-500 hover:bg-teal-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-teal-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>Nueva Ruta</span>
        </button>
      </div>

      <!-- STATS -->
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Total Rutas</p>
          <p class="text-2xl font-bold text-slate-800">{{ rutas().length }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Activas</p>
          <p class="text-2xl font-bold text-teal-600">{{ rutasActivas() }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Inactivas</p>
          <p class="text-2xl font-bold text-slate-400">{{ rutas().length - rutasActivas() }}</p>
        </div>
      </div>

      <!-- FILTRO -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center space-x-4">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por código o nombre de ruta..."
          class="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          [ngModelOptions]="{standalone: true}" />
        <select [(ngModel)]="filtroEstado" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todos los estados</option>
          <option value="ACTIVA">Activas</option>
          <option value="INACTIVA">Inactivas</option>
          <option value="SUSPENDIDA">Suspendidas</option>
        </select>
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Código</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre Ruta</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Itinerario</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Dist. (km)</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tarifa (S/)</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (rutasFiltradas().length === 0) {
                <tr><td colspan="7" class="px-6 py-16 text-center text-slate-400">Sin rutas registradas</td></tr>
              } @else {
                @for (ruta of rutasFiltradas(); track ruta.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4">
                      <span class="font-mono text-xs font-bold text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg">{{ ruta.codigo_ruta }}</span>
                    </td>
                    <td class="px-6 py-4 font-semibold text-slate-800">{{ ruta.nombre_ruta }}</td>
                    <td class="px-6 py-4 text-xs text-slate-500 max-w-[200px] truncate">{{ ruta.itinerario }}</td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ ruta.distancia_km ?? '—' }}</td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ ruta.tarifa_referencial != null ? 'S/ ' + ruta.tarifa_referencial : '—' }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                        [ngClass]="ruta.estado_ruta === 'ACTIVA' ? 'bg-teal-100 text-teal-700' : ruta.estado_ruta === 'SUSPENDIDA' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'">
                        {{ ruta.estado_ruta }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button (click)="abrirModalEditar(ruta)" class="text-xs text-sky-600 hover:text-sky-800 font-semibold">Editar</button>
                        <span class="text-slate-200">|</span>
                        <button (click)="toggleEstado(ruta)"
                          class="text-xs font-semibold"
                          [ngClass]="ruta.estado_ruta === 'ACTIVA' ? 'text-rose-500 hover:text-rose-700' : 'text-teal-600 hover:text-teal-800'">
                          {{ ruta.estado_ruta === 'ACTIVA' ? 'Desactivar' : 'Activar' }}
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- MODAL CREAR / EDITAR -->
    @if (mostrarModal()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-slate-800">{{ editando() ? 'Editar Ruta' : 'Nueva Ruta' }}</h3>
            <button (click)="cerrarModal()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form [formGroup]="rutaForm" (ngSubmit)="guardar()" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Código Ruta <span class="text-rose-500">*</span></label>
                <input formControlName="codigo_ruta" type="text"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  placeholder="PUN-JUL-001" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Estado</label>
                <select formControlName="estado_ruta"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500">
                  <option value="ACTIVA">Activa</option>
                  <option value="INACTIVA">Inactiva</option>
                  <option value="SUSPENDIDA">Suspendida</option>
                </select>
              </div>
              <div class="col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Nombre de Ruta <span class="text-rose-500">*</span></label>
                <input formControlName="nombre_ruta" type="text"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  placeholder="Puno – Juliaca – Lampa" />
              </div>
              <div class="col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Itinerario</label>
                <textarea formControlName="itinerario" rows="2"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                  placeholder="Puno → Juliaca → Lampa"></textarea>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Distancia (km)</label>
                <input formControlName="distancia_km" type="number" step="0.1"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  placeholder="44.5" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Tarifa Referencial (S/)</label>
                <input formControlName="tarifa_referencial" type="number" step="0.50"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  placeholder="5.00" />
              </div>
            </div>
            <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button type="button" (click)="cerrarModal()"
                class="px-5 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancelar</button>
              <button type="submit" [disabled]="rutaForm.invalid || guardando()"
                class="px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-semibold disabled:opacity-50">
                {{ guardando() ? 'Guardando...' : (editando() ? 'Actualizar' : 'Crear Ruta') }}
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
export class RutasAutorizadasComponent implements OnInit {
  private rutaService = inject(RutaService);
  private fb = inject(FormBuilder);

  rutas = signal<RutaAutorizada[]>([]);
  rutasFiltradas = signal<RutaAutorizada[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  mostrarModal = signal(false);
  editando = signal<RutaAutorizada | null>(null);
  busqueda = '';
  filtroEstado = '';

  rutasActivas = () => this.rutas().filter(r => r.estado_ruta === 'ACTIVA').length;

  rutaForm = this.fb.group({
    codigo_ruta: ['', Validators.required],
    nombre_ruta: ['', Validators.required],
    itinerario: [''],
    distancia_km: [null as number | null],
    tarifa_referencial: [null as number | null],
    estado_ruta: ['ACTIVA'],
  });

  ngOnInit(): void { this.cargarDatos(); }

  cargarDatos(): void {
    this.cargando.set(true);
    this.rutaService.getAll().subscribe({
      next: (r) => { this.rutas.set(r); this.rutasFiltradas.set(r); this.cargando.set(false); },
      error: () => { const m = this.mockRutas(); this.rutas.set(m); this.rutasFiltradas.set(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    let lista = this.rutas();
    if (this.busqueda) { const q = this.busqueda.toLowerCase(); lista = lista.filter(r => (r.codigo_ruta ?? '').toLowerCase().includes(q) || (r.nombre_ruta ?? '').toLowerCase().includes(q)); }
    if (this.filtroEstado) lista = lista.filter(r => r.estado_ruta === this.filtroEstado);
    this.rutasFiltradas.set(lista);
  }

  abrirModalCrear(): void { this.editando.set(null); this.rutaForm.reset({ estado_ruta: 'ACTIVA' }); this.mostrarModal.set(true); }

  abrirModalEditar(r: RutaAutorizada): void {
    this.editando.set(r);
    this.rutaForm.patchValue({ codigo_ruta: r.codigo_ruta, nombre_ruta: r.nombre_ruta, itinerario: r.itinerario, distancia_km: r.distancia_km ?? null, tarifa_referencial: r.tarifa_referencial ?? null, estado_ruta: r.estado_ruta });
    this.mostrarModal.set(true);
  }

  cerrarModal(): void { this.mostrarModal.set(false); this.editando.set(null); }

  guardar(): void {
    if (this.rutaForm.invalid) return;
    this.guardando.set(true);
    const val = this.rutaForm.getRawValue() as any;
    const obs = this.editando() ? this.rutaService.update(this.editando()!.id, val) : this.rutaService.create(val);
    obs.subscribe({ next: () => { this.guardando.set(false); this.cerrarModal(); this.cargarDatos(); }, error: () => { this.guardando.set(false); this.cerrarModal(); this.cargarDatos(); } });
  }

  toggleEstado(r: RutaAutorizada): void {
    if (!confirm(`¿Cambiar estado de la ruta ${r.codigo_ruta}?`)) return;
    this.rutaService.toggleEstado(r.id).subscribe({ next: () => this.cargarDatos(), error: () => this.cargarDatos() });
  }

  private mockRutas(): RutaAutorizada[] {
    return [
      { id: 1, codigo_ruta: 'PUN-JUL-001', nombre_ruta: 'Puno – Juliaca', itinerario: 'Puno → Juliaca', distancia_km: 44, tarifa_referencial: 4.50, estado_ruta: 'ACTIVA' },
      { id: 2, codigo_ruta: 'PUN-ILO-002', nombre_ruta: 'Puno – Ilave', itinerario: 'Puno → Ilave', distancia_km: 82, tarifa_referencial: 8.00, estado_ruta: 'ACTIVA' },
      { id: 3, codigo_ruta: 'JUL-LAM-003', nombre_ruta: 'Juliaca – Lampa', itinerario: 'Juliaca → Lampa', distancia_km: 31, tarifa_referencial: 3.50, estado_ruta: 'ACTIVA' },
      { id: 4, codigo_ruta: 'PUN-AZA-004', nombre_ruta: 'Puno – Azángaro', itinerario: 'Puno → Juliaca → Azángaro', distancia_km: 120, tarifa_referencial: 12.00, estado_ruta: 'INACTIVA' },
    ];
  }
}
