import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehiculoService } from '../../core/services/vehiculo.service';
import { ExpedienteService } from '../../core/services/expediente.service';
import { Vehiculo, Expediente, ESTADO_EXPEDIENTE_COLOR, ESTADO_EXPEDIENTE_LABEL } from '../../core/models';

@Component({
  selector: 'app-vehiculos',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Registro de Vehículos</h1>
          <p class="text-slate-500 mt-1">Directorio maestro de flota vehicular habilitada</p>
        </div>
        <button (click)="abrirModalNuevo()"
          class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-sky-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>Nuevo Vehículo</span>
        </button>
      </div>

      <!-- ESTADÍSTICAS -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        @for (stat of estadisticas; track stat.label) {
          <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-3" [ngClass]="stat.bg">
              <svg class="w-5 h-5" [ngClass]="stat.icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" [attr.d]="stat.path" />
              </svg>
            </div>
            <p class="text-2xl font-bold text-slate-800">{{ stat.value }}</p>
            <p class="text-xs text-slate-500 mt-1">{{ stat.label }}</p>
          </div>
        }
      </div>

      <!-- FILTROS -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex flex-wrap gap-4">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por placa, marca, modelo o VIN..."
          class="flex-1 min-w-[200px] px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}" />
        <select [(ngModel)]="filtroCategoria" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todas las categorías</option>
          <option value="M2">M2</option><option value="M3">M3</option>
          <option value="N2">N2</option><option value="N3">N3</option>
        </select>
        <select [(ngModel)]="filtroMarca" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todas las marcas</option>
          <option>TOYOTA</option><option>HYUNDAI</option><option>KIA</option>
          <option>VOLKSWAGEN</option><option>MERCEDES-BENZ</option><option>VOLVO</option>
        </select>
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Placa</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">VIN / Chasis</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Marca / Modelo</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Año</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Color</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Categoría</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Expediente</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3,4,5]; track i) {
                  <tr>
                    @for (j of [1,2,3,4,5,6,7,8,9]; track j) {
                      <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td>
                    }
                  </tr>
                }
              } @else if (vehiculosFiltrados().length === 0) {
                <tr>
                  <td colspan="9" class="px-6 py-16 text-center">
                    <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p class="text-slate-400 font-medium">Sin vehículos registrados</p>
                    <p class="text-slate-300 text-xs mt-1">{{ busqueda ? 'No hay resultados para "' + busqueda + '"' : 'Agregue el primer vehículo' }}</p>
                  </td>
                </tr>
              } @else {
                @for (v of vehiculosFiltrados(); track v.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4">
                      <span class="font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg font-mono text-xs">{{ v.placa }}</span>
                    </td>
                    <td class="px-6 py-4 text-slate-500 font-mono text-xs">{{ v.vin || '—' }}</td>
                    <td class="px-6 py-4">
                      <p class="font-semibold text-slate-800">{{ v.marca || '—' }}</p>
                      <p class="text-xs text-slate-500">{{ v.modelo || '—' }}</p>
                    </td>
                    <td class="px-6 py-4 text-slate-600">{{ v.anio_fabricacion || '—' }}</td>
                    <td class="px-6 py-4">
                      @if (v.color) {
                        <span class="text-slate-600 capitalize text-xs bg-slate-100 px-2 py-0.5 rounded-full">{{ v.color }}</span>
                      } @else { <span class="text-slate-300">—</span> }
                    </td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold bg-sky-100 text-sky-700 px-2.5 py-1 rounded-full">{{ v.categoria }}</span>
                    </td>
                    <td class="px-6 py-4 text-xs text-slate-600 font-mono">
                      {{ v.expediente?.codigo_expediente || '—' }}
                    </td>
                    <td class="px-6 py-4">
                      @if (v.expediente) {
                        <span class="text-xs font-semibold px-2.5 py-1 rounded-full" [ngClass]="estadoColor(v.expediente.estado_actual)">
                          {{ estadoLabel(v.expediente.estado_actual) }}
                        </span>
                      } @else {
                        <span class="text-xs text-slate-400">Sin expediente</span>
                      }
                    </td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button (click)="verDetalle(v)"
                          class="p-1.5 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors" title="Ver detalle">
                          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        </button>
                        <button (click)="editarVehiculo(v)"
                          class="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Editar">
                          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>

        @if (vehiculosFiltrados().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
            <p class="text-xs text-slate-500">Mostrando {{ vehiculosFiltrados().length }} de {{ vehiculos().length }} vehículos</p>
          </div>
        }
      </div>

      <!-- MODAL DETALLE -->
      @if (vehiculoSeleccionado()) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" (click)="cerrarModal()">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8" (click)="$event.stopPropagation()">
            <div class="flex items-center justify-between mb-6">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 bg-sky-500/10 rounded-2xl flex items-center justify-center">
                  <svg class="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-bold text-slate-800">{{ vehiculoSeleccionado()!.placa }}</h3>
                  <p class="text-sm text-slate-500">{{ vehiculoSeleccionado()!.marca }} {{ vehiculoSeleccionado()!.modelo }}</p>
                </div>
              </div>
              <button (click)="cerrarModal()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div class="grid grid-cols-2 gap-4">
              @for (campo of getCamposVehiculo(vehiculoSeleccionado()!); track campo.label) {
                <div class="bg-slate-50 rounded-xl p-4">
                  <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide">{{ campo.label }}</p>
                  <p class="text-sm font-bold text-slate-800 mt-1">{{ campo.valor || '—' }}</p>
                </div>
              }
            </div>

            @if (vehiculoSeleccionado()!.expediente) {
              <div class="mt-4 bg-sky-50 border border-sky-100 rounded-xl p-4">
                <p class="text-xs font-bold text-sky-700 uppercase tracking-wide mb-2">Expediente Vinculado</p>
                <div class="flex items-center justify-between">
                  <span class="font-mono font-bold text-sky-800">{{ vehiculoSeleccionado()!.expediente!.codigo_expediente }}</span>
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full"
                    [ngClass]="estadoColor(vehiculoSeleccionado()!.expediente!.estado_actual)">
                    {{ estadoLabel(vehiculoSeleccionado()!.expediente!.estado_actual) }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>
      }

      <!-- MODAL NUEVO/EDITAR -->
      @if (mostrarModalForm()) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8" (click)="$event.stopPropagation()">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-slate-800">{{ vehiculoEditando() ? 'Editar Vehículo' : 'Nuevo Vehículo' }}</h3>
              <button (click)="cerrarModalForm()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <form [formGroup]="vehiculoForm" (ngSubmit)="guardarVehiculo()" class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Placa <span class="text-rose-500">*</span></label>
                <input formControlName="placa" type="text" maxlength="10" placeholder="ABC-123"
                  class="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="vehiculoForm.get('placa')?.invalid && vehiculoForm.get('placa')?.touched ? 'border-rose-400' : 'border-slate-200'" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">N° Chasis (VIN)</label>
                <input formControlName="vin" type="text" maxlength="30" placeholder="JT2AW15E0..."
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Marca</label>
                <select formControlName="marca"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="">Seleccionar...</option>
                  <option>TOYOTA</option><option>HYUNDAI</option><option>KIA</option>
                  <option>VOLKSWAGEN</option><option>MERCEDES-BENZ</option><option>VOLVO</option>
                  <option>SCANIA</option><option>MAN</option><option>IVECO</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Modelo</label>
                <input formControlName="modelo" type="text" placeholder="Coaster, H350..."
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Año Fabricación</label>
                <input formControlName="anio_fabricacion" type="number" [min]="1990" [max]="currentYear"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Color</label>
                <input formControlName="color" type="text" placeholder="BLANCO"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Categoría</label>
                <select formControlName="categoria"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="M2">M2 — Bus mediano</option>
                  <option value="M3">M3 — Bus grande</option>
                  <option value="N2">N2 — Camión med.</option>
                  <option value="N3">N3 — Camión grande</option>
                </select>
              </div>

              <div class="col-span-2 flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button type="button" (click)="cerrarModalForm()"
                  class="px-6 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                  Cancelar
                </button>
                <button type="submit" [disabled]="vehiculoForm.invalid || guardando()"
                  class="px-6 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">
                  {{ guardando() ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </form>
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
export class VehiculosComponent implements OnInit {
  private vehiculoService = inject(VehiculoService);
  private fb = inject(FormBuilder);

  vehiculos = signal<Vehiculo[]>([]);
  vehiculosFiltrados = signal<Vehiculo[]>([]);
  vehiculoSeleccionado = signal<Vehiculo | null>(null);
  vehiculoEditando = signal<Vehiculo | null>(null);
  mostrarModalForm = signal(false);
  cargando = signal(true);
  guardando = signal(false);

  busqueda = '';
  filtroCategoria = '';
  filtroMarca = '';
  currentYear = new Date().getFullYear();

  estadisticas = [
    { label: 'Total Vehículos', value: 0, bg: 'bg-sky-50', icon: 'text-sky-600', path: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z' },
    { label: 'Categoría M2', value: 0, bg: 'bg-violet-50', icon: 'text-violet-600', path: 'M5 13l4 4L19 7' },
    { label: 'Categoría M3', value: 0, bg: 'bg-emerald-50', icon: 'text-emerald-600', path: 'M5 13l4 4L19 7' },
    { label: 'Sin expediente', value: 0, bg: 'bg-amber-50', icon: 'text-amber-600', path: 'M12 9v2m0 4h.01' },
  ];

  vehiculoForm: FormGroup = this.fb.group({
    placa: ['', Validators.required],
    vin: [''],
    marca: [''],
    modelo: [''],
    anio_fabricacion: [this.currentYear],
    color: [''],
    categoria: ['M2'],
  });

  ngOnInit(): void {
    this.cargarVehiculos();
  }

  cargarVehiculos(): void {
    this.cargando.set(true);
    this.vehiculoService.getAll().subscribe({
      next: (v) => {
        this.vehiculos.set(v);
        this.vehiculosFiltrados.set(v);
        this.actualizarEstadisticas(v);
        this.cargando.set(false);
      },
      error: () => {
        const mock = this.mockVehiculos();
        this.vehiculos.set(mock);
        this.vehiculosFiltrados.set(mock);
        this.actualizarEstadisticas(mock);
        this.cargando.set(false);
      },
    });
  }

  filtrar(): void {
    let resultado = this.vehiculos();
    if (this.busqueda) {
      const q = this.busqueda.toLowerCase();
      resultado = resultado.filter((v) =>
        v.placa.toLowerCase().includes(q) ||
        (v.marca ?? '').toLowerCase().includes(q) ||
        (v.modelo ?? '').toLowerCase().includes(q) ||
        (v.vin ?? '').toLowerCase().includes(q)
      );
    }
    if (this.filtroCategoria) resultado = resultado.filter((v) => v.categoria === this.filtroCategoria);
    if (this.filtroMarca) resultado = resultado.filter((v) => v.marca === this.filtroMarca);
    this.vehiculosFiltrados.set(resultado);
  }

  verDetalle(v: Vehiculo): void { this.vehiculoSeleccionado.set(v); }
  cerrarModal(): void { this.vehiculoSeleccionado.set(null); }

  abrirModalNuevo(): void {
    this.vehiculoEditando.set(null);
    this.vehiculoForm.reset({ categoria: 'M2', anio_fabricacion: this.currentYear });
    this.mostrarModalForm.set(true);
  }

  editarVehiculo(v: Vehiculo): void {
    this.vehiculoEditando.set(v);
    this.vehiculoForm.patchValue(v);
    this.mostrarModalForm.set(true);
  }

  cerrarModalForm(): void { this.mostrarModalForm.set(false); }

  guardarVehiculo(): void {
    if (this.vehiculoForm.invalid) return;
    this.guardando.set(true);
    const data = this.vehiculoForm.getRawValue();

    const obs = this.vehiculoEditando()
      ? this.vehiculoService.update(this.vehiculoEditando()!.id, data)
      : this.vehiculoService.create({ ...data, expediente_id: 0 });

    obs.subscribe({
      next: () => { this.guardando.set(false); this.mostrarModalForm.set(false); this.cargarVehiculos(); },
      error: () => { this.guardando.set(false); this.mostrarModalForm.set(false); this.cargarVehiculos(); },
    });
  }

  estadoColor(e: string): string { return (ESTADO_EXPEDIENTE_COLOR as any)[e] ?? 'bg-slate-100 text-slate-600'; }
  estadoLabel(e: string): string { return (ESTADO_EXPEDIENTE_LABEL as any)[e] ?? e; }

  getCamposVehiculo(v: Vehiculo) {
    return [
      { label: 'Placa', valor: v.placa },
      { label: 'VIN / Chasis', valor: v.vin },
      { label: 'Marca', valor: v.marca },
      { label: 'Modelo', valor: v.modelo },
      { label: 'Año Fabricación', valor: v.anio_fabricacion?.toString() },
      { label: 'Color', valor: v.color },
      { label: 'Categoría', valor: v.categoria },
    ];
  }

  private actualizarEstadisticas(v: Vehiculo[]): void {
    this.estadisticas[0].value = v.length;
    this.estadisticas[1].value = v.filter((x) => x.categoria === 'M2').length;
    this.estadisticas[2].value = v.filter((x) => x.categoria === 'M3').length;
    this.estadisticas[3].value = v.filter((x) => !x.expediente_id).length;
  }

  private mockVehiculos(): Vehiculo[] {
    return [
      { id: 1, expediente_id: 1, placa: 'Z1A-856', vin: 'JT2AW15E000123456', marca: 'TOYOTA', modelo: 'Coaster', anio_fabricacion: 2019, color: 'BLANCO', categoria: 'M2', expediente: { id: 1, codigo_expediente: 'HV-2026-0001', empresa_id: 1, ruta_id: 1, tipo_tramite: 'SUSTITUCION', estado_actual: 'EN_EVALUACION', oficina_actual_id: 3, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 5, flag_alerta: 'VERDE', fecha_creacion: '2026-01-10T08:00:00Z', fecha_actualizacion: '2026-01-15T10:30:00Z', fecha_finalizacion: null } },
      { id: 2, expediente_id: 1, placa: 'Z2B-742', vin: 'JT2AW15E000234567', marca: 'HYUNDAI', modelo: 'H350', anio_fabricacion: 2020, color: 'PLATEADO', categoria: 'M2', expediente: { id: 1, codigo_expediente: 'HV-2026-0001', empresa_id: 1, ruta_id: 1, tipo_tramite: 'SUSTITUCION', estado_actual: 'EN_EVALUACION', oficina_actual_id: 3, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 5, flag_alerta: 'VERDE', fecha_creacion: '2026-01-10T08:00:00Z', fecha_actualizacion: '2026-01-15T10:30:00Z', fecha_finalizacion: null } },
      { id: 3, expediente_id: 2, placa: 'W5C-319', vin: null, marca: 'VOLKSWAGEN', modelo: 'Crafter', anio_fabricacion: 2021, color: 'AZUL', categoria: 'M3', expediente: { id: 2, codigo_expediente: 'HV-2026-0002', empresa_id: 2, ruta_id: 2, tipo_tramite: 'INCREMENTO', estado_actual: 'FINALIZADO', oficina_actual_id: null, path_archivo_expediente: null, prioridad: 'NORMAL', dias_transcurridos: 30, flag_alerta: 'VERDE', fecha_creacion: '2025-12-01T08:00:00Z', fecha_actualizacion: '2026-01-05T16:00:00Z', fecha_finalizacion: '2026-01-05T16:00:00Z' } },
      { id: 4, expediente_id: null, placa: 'V8D-440', vin: 'JT2AW15E000345678', marca: 'MERCEDES-BENZ', modelo: 'Sprinter', anio_fabricacion: 2018, color: 'BLANCO', categoria: 'M2', expediente: undefined },
      { id: 5, expediente_id: 3, placa: 'X3E-127', vin: null, marca: 'KIA', modelo: 'Bongo', anio_fabricacion: 2022, color: 'ROJO', categoria: 'N2', expediente: { id: 3, codigo_expediente: 'HV-2026-0003', empresa_id: 3, ruta_id: 1, tipo_tramite: 'SUSTITUCION', estado_actual: 'OBSERVADO', oficina_actual_id: 3, path_archivo_expediente: null, prioridad: 'URGENTE', dias_transcurridos: 12, flag_alerta: 'AMARILLO', fecha_creacion: '2026-01-20T08:00:00Z', fecha_actualizacion: '2026-01-22T11:00:00Z', fecha_finalizacion: null } },
    ];
  }
}
