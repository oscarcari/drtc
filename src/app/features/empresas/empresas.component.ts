import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmpresaService } from '../../core/services/empresa.service';
import { EmpresaTransporte, CreateEmpresaDto } from '../../core/models';

@Component({
  selector: 'app-empresas',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Empresas de Transporte</h1>
          <p class="text-slate-500 mt-1">Registro maestro de empresas habilitadas — tabla: empresas_transporte</p>
        </div>
        <button (click)="abrirModal()"
          class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-sky-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>Nueva Empresa</span>
        </button>
      </div>

      <!-- BUSCADOR -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex gap-4">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por razón social, RUC o representante..."
          class="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}" />
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">RUC</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Razón Social</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Representante Legal</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">DNI Rep.</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Celular</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Correo</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3,4]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (empresasFiltradas().length === 0) {
                <tr>
                  <td colspan="7" class="px-6 py-16 text-center">
                    <svg class="w-12 h-12 text-slate-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                    </svg>
                    <p class="text-slate-400 font-medium">Sin empresas registradas</p>
                  </td>
                </tr>
              } @else {
                @for (emp of empresasFiltradas(); track emp.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4"><span class="font-mono font-bold text-slate-700 text-xs">{{ emp.ruc }}</span></td>
                    <td class="px-6 py-4">
                      <p class="font-semibold text-slate-800">{{ emp.razon_social }}</p>
                      @if (emp.direccion) { <p class="text-xs text-slate-400 mt-0.5">{{ emp.direccion }}</p> }
                    </td>
                    <td class="px-6 py-4 text-slate-600">{{ emp.representante_legal || '—' }}</td>
                    <td class="px-6 py-4 font-mono text-xs text-slate-600">{{ emp.dni_representante || '—' }}</td>
                    <td class="px-6 py-4 text-slate-600">{{ emp.celular || '—' }}</td>
                    <td class="px-6 py-4 text-slate-600 text-xs">{{ emp.correo_notificacion || '—' }}</td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button (click)="editarEmpresa(emp)"
                          class="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors">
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
        @if (empresasFiltradas().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100">
            <p class="text-xs text-slate-500">{{ empresasFiltradas().length }} empresas registradas</p>
          </div>
        }
      </div>

      <!-- MODAL FORMULARIO -->
      @if (mostrarModal()) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-8" (click)="$event.stopPropagation()">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-slate-800">{{ empresaEditando() ? 'Editar Empresa' : 'Nueva Empresa de Transporte' }}</h3>
              <button (click)="cerrarModal()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <form [formGroup]="empresaForm" (ngSubmit)="guardarEmpresa()" class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">RUC <span class="text-rose-500">*</span></label>
                <input formControlName="ruc" type="text" maxlength="11" placeholder="20123456789"
                  class="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('ruc')" />
                @if (hasError('ruc', 'pattern')) { <p class="text-xs text-rose-500 mt-1">11 dígitos numéricos</p> }
              </div>

              <div class="col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Razón Social <span class="text-rose-500">*</span></label>
                <input formControlName="razon_social" type="text" placeholder="EMPRESA DE TRANSPORTES SAC"
                  class="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('razon_social')" />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Representante Legal</label>
                <input formControlName="representante_legal" type="text" placeholder="Nombres y Apellidos"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">DNI del Representante</label>
                <input formControlName="dni_representante" type="text" maxlength="8" placeholder="12345678"
                  class="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('dni_representante')" />
                @if (hasError('dni_representante', 'pattern')) { <p class="text-xs text-rose-500 mt-1">8 dígitos numéricos</p> }
              </div>

              <div class="col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Dirección</label>
                <input formControlName="direccion" type="text" placeholder="Jr. Ejemplo N° 123, Puno"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Celular</label>
                <input formControlName="celular" type="tel" maxlength="15" placeholder="951234567"
                  class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Correo de Notificación</label>
                <input formControlName="correo_notificacion" type="email" placeholder="empresa@ejemplo.com"
                  class="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('correo_notificacion')" />
                @if (hasError('correo_notificacion', 'email')) { <p class="text-xs text-rose-500 mt-1">Correo inválido</p> }
              </div>

              <div class="col-span-2 flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button type="button" (click)="cerrarModal()"
                  class="px-6 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">
                  Cancelar
                </button>
                <button type="submit" [disabled]="empresaForm.invalid || guardando()"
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
export class EmpresasComponent implements OnInit {
  private empresaService = inject(EmpresaService);
  private fb = inject(FormBuilder);

  empresas = signal<EmpresaTransporte[]>([]);
  empresasFiltradas = signal<EmpresaTransporte[]>([]);
  empresaEditando = signal<EmpresaTransporte | null>(null);
  mostrarModal = signal(false);
  cargando = signal(true);
  guardando = signal(false);
  busqueda = '';

  empresaForm: FormGroup = this.fb.group({
    ruc: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    razon_social: ['', Validators.required],
    representante_legal: [''],
    dni_representante: ['', Validators.pattern(/^\d{8}$/)],
    direccion: [''],
    celular: [''],
    correo_notificacion: ['', Validators.email],
  });

  ngOnInit(): void { this.cargarEmpresas(); }

  cargarEmpresas(): void {
    this.cargando.set(true);
    this.empresaService.getAll().subscribe({
      next: (e) => { this.empresas.set(e); this.empresasFiltradas.set(e); this.cargando.set(false); },
      error: () => { const m = this.mockEmpresas(); this.empresas.set(m); this.empresasFiltradas.set(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    if (!this.busqueda) { this.empresasFiltradas.set(this.empresas()); return; }
    const q = this.busqueda.toLowerCase();
    this.empresasFiltradas.set(this.empresas().filter((e) =>
      e.ruc.includes(q) ||
      e.razon_social.toLowerCase().includes(q) ||
      (e.representante_legal ?? '').toLowerCase().includes(q)
    ));
  }

  abrirModal(): void { this.empresaEditando.set(null); this.empresaForm.reset(); this.mostrarModal.set(true); }
  cerrarModal(): void { this.mostrarModal.set(false); }

  editarEmpresa(emp: EmpresaTransporte): void {
    this.empresaEditando.set(emp);
    this.empresaForm.patchValue(emp);
    this.mostrarModal.set(true);
  }

  guardarEmpresa(): void {
    if (this.empresaForm.invalid) return;
    this.guardando.set(true);
    const data = this.empresaForm.getRawValue() as CreateEmpresaDto;

    const obs = this.empresaEditando()
      ? this.empresaService.update(this.empresaEditando()!.id, data)
      : this.empresaService.create(data);

    obs.subscribe({
      next: () => { this.guardando.set(false); this.mostrarModal.set(false); this.cargarEmpresas(); },
      error: () => { this.guardando.set(false); this.mostrarModal.set(false); this.cargarEmpresas(); },
    });
  }

  getFieldClass(field: string): string {
    const c = this.empresaForm.get(field);
    if (!c || !c.touched) return 'border-slate-200';
    return c.invalid ? 'border-rose-400 bg-rose-50' : 'border-emerald-400';
  }

  hasError(field: string, error: string): boolean {
    const c = this.empresaForm.get(field);
    return !!(c?.hasError(error) && c.touched);
  }

  private mockEmpresas(): EmpresaTransporte[] {
    return [
      { id: 1, ruc: '20501234567', razon_social: 'TRANS PUNO SAC', representante_legal: 'Juan Carlos Quispe Mamani', dni_representante: '12345678', direccion: 'Jr. Lima N° 123, Puno', celular: '951234567', correo_notificacion: 'info@transpuno.com' },
      { id: 2, ruc: '20601234567', razon_social: 'EMPRESA FLOTA PUNO EIRL', representante_legal: 'María Elena Mamani Flores', dni_representante: '87654321', direccion: 'Av. El Sol N° 456, Puno', celular: '952345678', correo_notificacion: 'contacto@flotapuno.com' },
      { id: 3, ruc: '20701234567', razon_social: 'TRANSPORTES INKA EXPRESS SAC', representante_legal: 'Pedro Augusto Flores Ccopa', dni_representante: '45678901', direccion: 'Jr. Moquegua N° 789, Puno', celular: '953456789', correo_notificacion: null },
      { id: 4, ruc: '20801234567', razon_social: 'TURISMO PUNO ALTIPLANO SA', representante_legal: 'Rosa Alicia Condori Huanca', dni_representante: '23456789', direccion: null, celular: '954567890', correo_notificacion: 'turismo@altiplano.pe' },
    ];
  }
}
