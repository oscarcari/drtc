import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RequisitoTupaService } from '../../core/services/requisito-tupa.service';
import { RequisitoTupa } from '../../core/models';

@Component({
  selector: 'app-requisitos-tupa',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Requisitos TUPA</h1>
          <p class="text-slate-500 mt-1">Catálogo de documentos requeridos — tabla: requisitos_tupa</p>
        </div>
        <button (click)="abrirModalCrear()"
          class="flex items-center space-x-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-indigo-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>Nuevo Requisito</span>
        </button>
      </div>

      <!-- FILTROS -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center space-x-4">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por nombre de requisito..."
          class="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          [ngModelOptions]="{standalone: true}" />
        <select [(ngModel)]="filtroTipo" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todos los tipos</option>
          <option value="SUSTITUCION">Sustitución</option>
          <option value="INCREMENTO">Incremento</option>
          <option value="AMBOS">Ambos</option>
        </select>
        <select [(ngModel)]="filtroObligatorio" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todos</option>
          <option value="true">Obligatorios</option>
          <option value="false">Opcionales</option>
        </select>
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-12">Ord.</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre del Requisito</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Trámite</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Categoría</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Obligatorio</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Formato</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3,4]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (requisitosFiltrados().length === 0) {
                <tr><td colspan="7" class="px-6 py-16 text-center text-slate-400">Sin requisitos registrados</td></tr>
              } @else {
                @for (req of requisitosFiltrados(); track req.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4 text-xs font-mono text-slate-400">{{ req.orden }}</td>
                    <td class="px-6 py-4">
                      <p class="font-semibold text-slate-800">{{ req.nombre_requisito }}</p>
                      @if (req.descripcion) {
                        <p class="text-xs text-slate-400 mt-0.5">{{ req.descripcion }}</p>
                      }
                    </td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                        [ngClass]="req.aplica_a === 'INCREMENTO' ? 'bg-sky-100 text-sky-700' : req.aplica_a === 'SUSTITUCION' ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-600'">
                        {{ req.aplica_a }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ req.categoria_vehiculo || 'Todos' }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                        [ngClass]="req.es_obligatorio ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'">
                        {{ req.es_obligatorio ? 'Obligatorio' : 'Opcional' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ req.formato_aceptado || 'PDF' }}</td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button (click)="abrirModalEditar(req)" class="text-xs text-sky-600 hover:text-sky-800 font-semibold">Editar</button>
                        <span class="text-slate-200">|</span>
                        <button (click)="eliminar(req)" class="text-xs text-rose-500 hover:text-rose-700 font-semibold">Eliminar</button>
                      </div>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
        @if (requisitosFiltrados().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100">
            <p class="text-xs text-slate-500">{{ requisitosFiltrados().length }} requisitos · {{ requisitos().filter(r => r.es_obligatorio).length }} obligatorios</p>
          </div>
        }
      </div>
    </div>

    <!-- MODAL -->
    @if (mostrarModal()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-slate-800">{{ editando() ? 'Editar Requisito' : 'Nuevo Requisito' }}</h3>
            <button (click)="cerrarModal()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form [formGroup]="requisitoForm" (ngSubmit)="guardar()" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1.5">Nombre del Requisito <span class="text-rose-500">*</span></label>
              <input formControlName="nombre_requisito" type="text"
                class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                placeholder="Ej. Certificado de inspección técnica vehicular" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1.5">Descripción</label>
              <textarea formControlName="descripcion" rows="2"
                class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                placeholder="Descripción adicional del requisito"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Aplica a</label>
                <select formControlName="aplica_a"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
                  <option value="AMBOS">Ambos trámites</option>
                  <option value="SUSTITUCION">Solo Sustitución</option>
                  <option value="INCREMENTO">Solo Incremento</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Orden</label>
                <input formControlName="orden" type="number" min="1"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Categoría Vehículo</label>
                <select formControlName="categoria_vehiculo"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
                  <option value="">Todos</option>
                  <option value="M2">M2</option>
                  <option value="M3">M3</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Formato Aceptado</label>
                <input formControlName="formato_aceptado" type="text"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  placeholder="PDF, JPG" />
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <input formControlName="es_obligatorio" type="checkbox" id="esObligatorio" class="w-4 h-4 text-indigo-600 rounded" />
              <label for="esObligatorio" class="text-sm font-semibold text-slate-700">Requisito obligatorio</label>
            </div>
            <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button type="button" (click)="cerrarModal()"
                class="px-5 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancelar</button>
              <button type="submit" [disabled]="requisitoForm.invalid || guardando()"
                class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-sm font-semibold disabled:opacity-50">
                {{ guardando() ? 'Guardando...' : (editando() ? 'Actualizar' : 'Crear') }}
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
export class RequisitosTupaComponent implements OnInit {
  private requisitoService = inject(RequisitoTupaService);
  private fb = inject(FormBuilder);

  requisitos = signal<RequisitoTupa[]>([]);
  requisitosFiltrados = signal<RequisitoTupa[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  mostrarModal = signal(false);
  editando = signal<RequisitoTupa | null>(null);
  busqueda = '';
  filtroTipo = '';
  filtroObligatorio = '';

  requisitoForm = this.fb.group({
    nombre_requisito: ['', Validators.required],
    descripcion: [''],
    aplica_a: ['AMBOS'],
    es_obligatorio: [true],
    orden: [1, [Validators.required, Validators.min(1)]],
    categoria_vehiculo: [''],
    formato_aceptado: ['PDF'],
  });

  ngOnInit(): void { this.cargarDatos(); }

  cargarDatos(): void {
    this.cargando.set(true);
    this.requisitoService.getAll().subscribe({
      next: (r) => { this.requisitos.set(r); this.requisitosFiltrados.set(r); this.cargando.set(false); },
      error: () => { const m = this.mockRequisitos(); this.requisitos.set(m); this.requisitosFiltrados.set(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    let lista = this.requisitos();
    if (this.busqueda) { const q = this.busqueda.toLowerCase(); lista = lista.filter(r => r.nombre_requisito.toLowerCase().includes(q)); }
    if (this.filtroTipo) lista = lista.filter(r => r.aplica_a === this.filtroTipo);
    if (this.filtroObligatorio !== '') lista = lista.filter(r => String(r.es_obligatorio) === this.filtroObligatorio);
    this.requisitosFiltrados.set(lista);
  }

  abrirModalCrear(): void {
    this.editando.set(null);
    this.requisitoForm.reset({ aplica_a: 'AMBOS', es_obligatorio: true, orden: this.requisitos().length + 1, formato_aceptado: 'PDF' });
    this.mostrarModal.set(true);
  }

  abrirModalEditar(r: RequisitoTupa): void {
    this.editando.set(r);
    this.requisitoForm.patchValue({ nombre_requisito: r.nombre_requisito, descripcion: r.descripcion ?? '', aplica_a: r.aplica_a, es_obligatorio: r.es_obligatorio, orden: r.orden, categoria_vehiculo: r.categoria_vehiculo ?? '', formato_aceptado: r.formato_aceptado ?? 'PDF' });
    this.mostrarModal.set(true);
  }

  cerrarModal(): void { this.mostrarModal.set(false); this.editando.set(null); }

  guardar(): void {
    if (this.requisitoForm.invalid) return;
    this.guardando.set(true);
    const val = this.requisitoForm.getRawValue() as any;
    const obs = this.editando() ? this.requisitoService.update(this.editando()!.id, val) : this.requisitoService.create(val);
    obs.subscribe({ next: () => { this.guardando.set(false); this.cerrarModal(); this.cargarDatos(); }, error: () => { this.guardando.set(false); this.cerrarModal(); this.cargarDatos(); } });
  }

  eliminar(r: RequisitoTupa): void {
    if (!confirm(`¿Eliminar el requisito "${r.nombre_requisito}"?`)) return;
    this.requisitoService.delete(r.id).subscribe({ next: () => this.cargarDatos(), error: () => this.cargarDatos() });
  }

  private mockRequisitos(): RequisitoTupa[] {
    return [
      { id: 1, nombre_requisito: 'Solicitud dirigida al Director Regional', descripcion: 'Escrito formal indicando el tipo de trámite', aplica_a: 'AMBOS', es_obligatorio: true, orden: 1, categoria_vehiculo: null, formato_aceptado: 'PDF' },
      { id: 2, nombre_requisito: 'Tarjeta de Propiedad del Vehículo', descripcion: 'Copia legalizada', aplica_a: 'AMBOS', es_obligatorio: true, orden: 2, categoria_vehiculo: null, formato_aceptado: 'PDF' },
      { id: 3, nombre_requisito: 'SOAT vigente', descripcion: null, aplica_a: 'AMBOS', es_obligatorio: true, orden: 3, categoria_vehiculo: null, formato_aceptado: 'PDF' },
      { id: 4, nombre_requisito: 'Certificado de Inspección Técnica Vehicular', descripcion: null, aplica_a: 'AMBOS', es_obligatorio: true, orden: 4, categoria_vehiculo: null, formato_aceptado: 'PDF' },
      { id: 5, nombre_requisito: 'Póliza CAR vigente', descripcion: 'Seguro complementario de trabajo de riesgo', aplica_a: 'AMBOS', es_obligatorio: true, orden: 5, categoria_vehiculo: null, formato_aceptado: 'PDF' },
      { id: 6, nombre_requisito: 'Voucher de pago de tasa TUPA', descripcion: 'Pago en el Banco de la Nación', aplica_a: 'AMBOS', es_obligatorio: true, orden: 6, categoria_vehiculo: null, formato_aceptado: 'PDF,JPG' },
      { id: 7, nombre_requisito: 'Resolución de habilitación anterior', descripcion: 'Solo para sustitución', aplica_a: 'SUSTITUCION', es_obligatorio: true, orden: 7, categoria_vehiculo: null, formato_aceptado: 'PDF' },
      { id: 8, nombre_requisito: 'Contrato de compraventa o cesión', descripcion: null, aplica_a: 'SUSTITUCION', es_obligatorio: false, orden: 8, categoria_vehiculo: null, formato_aceptado: 'PDF' },
    ];
  }
}
