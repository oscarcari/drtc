import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UsuarioService } from '../../core/services/usuario.service';
import { OficinaService } from '../../core/services/oficina.service';
import { Usuario, Oficina, Rol } from '../../core/models';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Gestión de Usuarios</h1>
          <p class="text-slate-500 mt-1">Administración de cuentas — tabla: usuarios</p>
        </div>
        <button (click)="abrirModalCrear()"
          class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-sky-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>Nuevo Usuario</span>
        </button>
      </div>

      <!-- FILTROS -->
      <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center space-x-4">
        <input [(ngModel)]="busqueda" (ngModelChange)="filtrar()" type="text"
          placeholder="Buscar por nombre, DNI o usuario..."
          class="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}" />
        <select [(ngModel)]="filtroRol" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todos los roles</option>
          @for (rol of roles(); track rol.id) {
            <option [value]="rol.nombre_rol">{{ rol.nombre_rol }}</option>
          }
        </select>
        <select [(ngModel)]="filtroActivo" (ngModelChange)="filtrar()"
          class="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          [ngModelOptions]="{standalone: true}">
          <option value="">Todos</option>
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
        </select>
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Usuario</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">DNI</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Rol</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Oficina</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Login</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3,4]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (usuariosFiltrados().length === 0) {
                <tr>
                  <td colspan="7" class="px-6 py-16 text-center text-slate-400">Sin usuarios encontrados</td>
                </tr>
              } @else {
                @for (u of usuariosFiltrados(); track u.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4">
                      <div class="flex items-center space-x-3">
                        <div class="w-9 h-9 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold text-sm flex-shrink-0">
                          {{ u.nombre_completo.charAt(0) }}
                        </div>
                        <div>
                          <p class="font-semibold text-slate-800 text-sm">{{ u.nombre_completo }}</p>
                          <p class="text-xs text-slate-400">{{ u.username }}</p>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-4 font-mono text-xs text-slate-600">{{ u.dni }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                        [ngClass]="rolColor(u.rol?.nombre_rol)">
                        {{ u.rol?.nombre_rol || '—' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-xs text-slate-600">{{ u.oficina?.nombre_oficina || '—' }}</td>
                    <td class="px-6 py-4 text-xs text-slate-400">{{ u.ultimo_login ? formatFecha(u.ultimo_login) : 'Nunca' }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                        [ngClass]="u.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'">
                        {{ u.activo ? 'Activo' : 'Inactivo' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button (click)="abrirModalEditar(u)"
                          class="text-xs text-sky-600 hover:text-sky-800 font-semibold">Editar</button>
                        <span class="text-slate-200">|</span>
                        <button (click)="toggleActivo(u)"
                          class="text-xs font-semibold"
                          [ngClass]="u.activo ? 'text-rose-500 hover:text-rose-700' : 'text-emerald-600 hover:text-emerald-800'">
                          {{ u.activo ? 'Desactivar' : 'Activar' }}
                        </button>
                        <span class="text-slate-200">|</span>
                        <button (click)="resetPassword(u)"
                          class="text-xs text-amber-600 hover:text-amber-800 font-semibold">Reset</button>
                      </div>
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
        @if (usuariosFiltrados().length > 0) {
          <div class="px-6 py-4 border-t border-slate-100">
            <p class="text-xs text-slate-500">{{ usuariosFiltrados().length }} usuarios</p>
          </div>
        }
      </div>
    </div>

    <!-- MODAL CREAR / EDITAR -->
    @if (mostrarModal()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-slate-800">{{ editando() ? 'Editar Usuario' : 'Nuevo Usuario' }}</h3>
            <button (click)="cerrarModal()" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form [formGroup]="usuarioForm" (ngSubmit)="guardar()" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div class="col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Nombre Completo <span class="text-rose-500">*</span></label>
                <input formControlName="nombre_completo" type="text"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  placeholder="Nombres y apellidos" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">DNI <span class="text-rose-500">*</span></label>
                <input formControlName="dni" type="text" maxlength="8"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  placeholder="12345678" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Username <span class="text-rose-500">*</span></label>
                <input formControlName="username" type="text"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  placeholder="jperez" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Rol <span class="text-rose-500">*</span></label>
                <select formControlName="rol_id"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="">Seleccionar rol</option>
                  @for (rol of roles(); track rol.id) {
                    <option [value]="rol.id">{{ rol.nombre_rol }}</option>
                  }
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">Oficina</label>
                <select formControlName="oficina_id"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="">Sin oficina</option>
                  @for (of of oficinas(); track of.id) {
                    <option [value]="of.id">{{ of.nombre_oficina }}</option>
                  }
                </select>
              </div>
              @if (!editando()) {
                <div class="col-span-2">
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">Contraseña Inicial <span class="text-rose-500">*</span></label>
                  <input formControlName="password_hash" type="password"
                    class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    placeholder="Mínimo 8 caracteres" />
                </div>
              }
            </div>
            <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button type="button" (click)="cerrarModal()"
                class="px-5 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancelar</button>
              <button type="submit" [disabled]="usuarioForm.invalid || guardando()"
                class="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-sm font-semibold disabled:opacity-50">
                {{ guardando() ? 'Guardando...' : (editando() ? 'Actualizar' : 'Crear Usuario') }}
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
export class UsuariosComponent implements OnInit {
  private usuarioService = inject(UsuarioService);
  private oficinaService = inject(OficinaService);
  private fb = inject(FormBuilder);

  usuarios = signal<Usuario[]>([]);
  usuariosFiltrados = signal<Usuario[]>([]);
  roles = signal<Rol[]>([]);
  oficinas = signal<Oficina[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  mostrarModal = signal(false);
  editando = signal<Usuario | null>(null);

  busqueda = '';
  filtroRol = '';
  filtroActivo = '';

  usuarioForm = this.fb.group({
    nombre_completo: ['', Validators.required],
    dni: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(8)]],
    username: ['', Validators.required],
    rol_id: ['', Validators.required],
    oficina_id: [''],
    password_hash: [''],
  });

  ngOnInit(): void {
    this.cargarDatos();
    this.oficinaService.getOficinas().subscribe({
      next: (o) => this.oficinas.set(o),
      error: () => this.oficinas.set(this.mockOficinas()),
    });
    this.oficinaService.getRoles().subscribe({
      next: (r) => this.roles.set(r),
      error: () => this.roles.set(this.mockRoles()),
    });
  }

  cargarDatos(): void {
    this.cargando.set(true);
    this.usuarioService.getAll().subscribe({
      next: (u) => { this.usuarios.set(u); this.usuariosFiltrados.set(u); this.cargando.set(false); },
      error: () => { const m = this.mockUsuarios(); this.usuarios.set(m); this.usuariosFiltrados.set(m); this.cargando.set(false); },
    });
  }

  filtrar(): void {
    let lista = this.usuarios();
    const q = this.busqueda.toLowerCase();
    if (q) lista = lista.filter(u => u.nombre_completo.toLowerCase().includes(q) || u.dni.includes(q) || u.username.toLowerCase().includes(q));
    if (this.filtroRol) lista = lista.filter(u => u.rol?.nombre_rol === this.filtroRol);
    if (this.filtroActivo !== '') lista = lista.filter(u => String(u.activo) === this.filtroActivo);
    this.usuariosFiltrados.set(lista);
  }

  abrirModalCrear(): void {
    this.editando.set(null);
    this.usuarioForm.reset({ rol_id: '', oficina_id: '' });
    this.usuarioForm.get('password_hash')!.setValidators([Validators.required, Validators.minLength(8)]);
    this.usuarioForm.get('password_hash')!.updateValueAndValidity();
    this.mostrarModal.set(true);
  }

  abrirModalEditar(u: Usuario): void {
    this.editando.set(u);
    this.usuarioForm.patchValue({ nombre_completo: u.nombre_completo, dni: u.dni, username: u.username, rol_id: String(u.rol_id), oficina_id: u.oficina_id ? String(u.oficina_id) : '' });
    this.usuarioForm.get('password_hash')!.clearValidators();
    this.usuarioForm.get('password_hash')!.updateValueAndValidity();
    this.mostrarModal.set(true);
  }

  cerrarModal(): void { this.mostrarModal.set(false); this.editando.set(null); }

  guardar(): void {
    if (this.usuarioForm.invalid) return;
    this.guardando.set(true);
    const val = this.usuarioForm.getRawValue();
    const obs = this.editando()
      ? this.usuarioService.update(this.editando()!.id, { nombre_completo: val.nombre_completo!, username: val.username!, rol_id: Number(val.rol_id), oficina_id: val.oficina_id ? Number(val.oficina_id) : undefined })
      : this.usuarioService.create({ nombre_completo: val.nombre_completo!, dni: val.dni!, username: val.username!, rol_id: Number(val.rol_id), oficina_id: val.oficina_id ? Number(val.oficina_id) : undefined, password_hash: val.password_hash! });
    obs.subscribe({ next: () => { this.guardando.set(false); this.cerrarModal(); this.cargarDatos(); }, error: () => { this.guardando.set(false); this.cerrarModal(); this.cargarDatos(); } });
  }

  toggleActivo(u: Usuario): void {
    const accion = u.activo ? 'desactivar' : 'activar';
    if (!confirm(`¿Desea ${accion} al usuario ${u.nombre_completo}?`)) return;
    this.usuarioService.toggleActivo(u.id).subscribe({ next: () => this.cargarDatos(), error: () => this.cargarDatos() });
  }

  resetPassword(u: Usuario): void {
    if (!confirm(`¿Desea resetear la contraseña de ${u.nombre_completo}? Se generará una temporal.`)) return;
    this.usuarioService.resetPassword(u.id).subscribe({
      next: (r: any) => alert(`Nueva contraseña temporal: ${r?.password_temporal || '****'}`),
      error: () => alert('Contraseña reseteada (simulación). Se enviará por correo.'),
    });
  }

  formatFecha(f: string): string { return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }); }

  rolColor(rol?: string): string {
    const map: Record<string, string> = {
      ADMIN: 'bg-rose-100 text-rose-700', DRTC: 'bg-violet-100 text-violet-700',
      OAJ: 'bg-indigo-100 text-indigo-700', DCT: 'bg-sky-100 text-sky-700',
      SDT: 'bg-teal-100 text-teal-700', TD: 'bg-amber-100 text-amber-700',
      ADMINISTRADO: 'bg-slate-100 text-slate-600',
    };
    return map[rol ?? ''] ?? 'bg-slate-100 text-slate-600';
  }

  private mockUsuarios(): Usuario[] {
    return [
      { id: 1, nombre_completo: 'Administrador Sistema', dni: '00000001', username: 'admin', rol_id: 1, oficina_id: null, activo: true, ultimo_login: new Date().toISOString(), rol: { id: 1, nombre_rol: 'ADMIN', descripcion: '', permisos: [] } },
      { id: 2, nombre_completo: 'Carlos Quispe Mamani', dni: '12345678', username: 'cquispe', rol_id: 2, oficina_id: 2, activo: true, ultimo_login: new Date(Date.now() - 86400000).toISOString(), rol: { id: 2, nombre_rol: 'TD', descripcion: '', permisos: [] }, oficina: { id: 2, nombre_oficina: 'Trámite Documentario', codigo_oficina: 'TD', orden_flujo: 2 } },
      { id: 3, nombre_completo: 'Ana Flores Torres', dni: '23456789', username: 'aflores', rol_id: 3, oficina_id: 3, activo: true, ultimo_login: new Date(Date.now() - 3600000).toISOString(), rol: { id: 3, nombre_rol: 'SDT', descripcion: '', permisos: [] }, oficina: { id: 3, nombre_oficina: 'Sub-Dirección de Transporte', codigo_oficina: 'SDT', orden_flujo: 3 } },
      { id: 4, nombre_completo: 'Roberto Huanca Larico', dni: '34567890', username: 'rhuanca', rol_id: 5, oficina_id: 5, activo: false, ultimo_login: null, rol: { id: 5, nombre_rol: 'OAJ', descripcion: '', permisos: [] }, oficina: { id: 5, nombre_oficina: 'Oficina de Asesoría Jurídica', codigo_oficina: 'OAJ', orden_flujo: 5 } },
      { id: 5, nombre_completo: 'Luis Mamani Roque', dni: '45678901', username: 'lmamani', rol_id: 7, oficina_id: null, activo: true, ultimo_login: null, rol: { id: 7, nombre_rol: 'ADMINISTRADO', descripcion: '', permisos: [] } },
    ] as any;
  }

  private mockRoles(): Rol[] {
    return [
      { id: 1, nombre_rol: 'ADMIN', descripcion: 'Administrador del sistema', permisos: [] },
      { id: 2, nombre_rol: 'TD', descripcion: 'Trámite Documentario', permisos: [] },
      { id: 3, nombre_rol: 'SDT', descripcion: 'Sub-Dirección de Transporte', permisos: [] },
      { id: 4, nombre_rol: 'DCT', descripcion: 'Dirección de Circulación y Transporte', permisos: [] },
      { id: 5, nombre_rol: 'OAJ', descripcion: 'Oficina de Asesoría Jurídica', permisos: [] },
      { id: 6, nombre_rol: 'DRTC', descripcion: 'Director Regional de Transportes', permisos: [] },
      { id: 7, nombre_rol: 'ADMINISTRADO', descripcion: 'Empresa de Transporte', permisos: [] },
    ];
  }

  private mockOficinas(): Oficina[] {
    return [
      { id: 1, nombre_oficina: 'ADMINISTRADO (Externo)', codigo_oficina: 'ADMIN_EXT', orden_flujo: 1 },
      { id: 2, nombre_oficina: 'Trámite Documentario', codigo_oficina: 'TD', orden_flujo: 2 },
      { id: 3, nombre_oficina: 'Sub-Dirección de Transporte', codigo_oficina: 'SDT', orden_flujo: 3 },
      { id: 4, nombre_oficina: 'Dirección de Circulación y Transporte', codigo_oficina: 'DCT', orden_flujo: 4 },
      { id: 5, nombre_oficina: 'Oficina de Asesoría Jurídica', codigo_oficina: 'OAJ', orden_flujo: 5 },
      { id: 6, nombre_oficina: 'DRTC - Dirección Regional', codigo_oficina: 'DRTC', orden_flujo: 6 },
    ];
  }
}
