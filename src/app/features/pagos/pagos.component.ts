import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PagoService } from '../../core/services/pago.service';
import { PagoTupa, CreatePagoDto } from '../../core/models';

@Component({
  selector: 'app-pagos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Pagos TUPA</h1>
          <p class="text-slate-500 mt-1">Registro de vouchers de pago — tabla: pagos_tupa</p>
        </div>
        <button (click)="mostrarModalRegistro.set(true)"
          class="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-emerald-200">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
          <span>Registrar Pago</span>
        </button>
      </div>

      <!-- KPI -->
      <div class="grid grid-cols-3 gap-4">
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Total Recaudado</p>
          <p class="text-2xl font-bold text-slate-800">S/ {{ totalRecaudado() | number:'1.2-2' }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Pagos Válidos</p>
          <p class="text-2xl font-bold text-emerald-600">{{ pagosValidos() }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <p class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Pagos Invalidados</p>
          <p class="text-2xl font-bold text-rose-600">{{ pagosInvalidados() }}</p>
        </div>
      </div>

      <!-- TABLA -->
      <div class="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-100 bg-slate-50">
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">N° Operación</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Expediente</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Monto</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Banco</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha Pago</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Validación</th>
                <th class="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
                <th class="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @if (cargando()) {
                @for (i of [1,2,3]; track i) {
                  <tr>@for (j of [1,2,3,4,5,6,7,8]; track j) { <td class="px-6 py-4"><div class="h-4 bg-slate-100 rounded animate-pulse"></div></td> }</tr>
                }
              } @else if (pagos().length === 0) {
                <tr>
                  <td colspan="8" class="px-6 py-16 text-center text-slate-400">Sin pagos registrados</td>
                </tr>
              } @else {
                @for (pago of pagos(); track pago.id) {
                  <tr class="hover:bg-slate-50/50 transition-colors group">
                    <td class="px-6 py-4"><span class="font-mono text-xs font-bold text-slate-700">{{ pago.numero_operacion }}</span></td>
                    <td class="px-6 py-4"><span class="font-mono text-xs text-sky-700">{{ pago.expediente?.codigo_expediente || 'EXP-' + pago.expediente_id }}</span></td>
                    <td class="px-6 py-4"><span class="font-bold text-slate-800">S/ {{ pago.monto | number:'1.2-2' }}</span></td>
                    <td class="px-6 py-4 text-slate-600 text-xs">{{ pago.banco_emisor }}</td>
                    <td class="px-6 py-4 text-slate-600 text-xs">{{ formatFecha(pago.fecha_pago) }}</td>
                    <td class="px-6 py-4 text-slate-600 text-xs">{{ formatFecha(pago.fecha_validacion) }}</td>
                    <td class="px-6 py-4">
                      <span class="text-xs font-bold px-2.5 py-1 rounded-full"
                        [ngClass]="pago.es_valido ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'">
                        {{ pago.es_valido ? 'Válido' : 'Invalidado' }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-right">
                      @if (pago.es_valido) {
                        <button (click)="invalidarPago(pago)"
                          class="text-xs text-rose-600 hover:text-rose-800 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                          Invalidar
                        </button>
                      }
                    </td>
                  </tr>
                }
              }
            </tbody>
          </table>
        </div>
      </div>

      <!-- MODAL REGISTRAR PAGO -->
      @if (mostrarModalRegistro()) {
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-xl font-bold text-slate-800">Registrar Pago TUPA</h3>
              <button (click)="mostrarModalRegistro.set(false)" class="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-xl">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form [formGroup]="pagoForm" (ngSubmit)="registrarPago()" class="space-y-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">ID de Expediente <span class="text-rose-500">*</span></label>
                <input formControlName="expediente_id" type="number"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  placeholder="123" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1.5">N° de Operación <span class="text-rose-500">*</span></label>
                <input formControlName="numero_operacion" type="text"
                  class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  placeholder="0001234567890" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">Monto (S/) <span class="text-rose-500">*</span></label>
                  <input formControlName="monto" type="number" step="0.01"
                    class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    placeholder="0.00" />
                </div>
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1.5">Fecha de Pago <span class="text-rose-500">*</span></label>
                  <input formControlName="fecha_pago" type="date"
                    class="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
                </div>
              </div>
              <div class="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button type="button" (click)="mostrarModalRegistro.set(false)"
                  class="px-5 py-2.5 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50">Cancelar</button>
                <button type="submit" [disabled]="pagoForm.invalid || guardando()"
                  class="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold disabled:opacity-50">
                  {{ guardando() ? 'Guardando...' : 'Registrar' }}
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
export class PagosComponent implements OnInit {
  private pagoService = inject(PagoService);
  private fb = inject(FormBuilder);

  pagos = signal<PagoTupa[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  mostrarModalRegistro = signal(false);

  totalRecaudado = signal(0);
  pagosValidos = signal(0);
  pagosInvalidados = signal(0);

  pagoForm = this.fb.group({
    expediente_id: [null, [Validators.required, Validators.min(1)]],
    numero_operacion: ['', Validators.required],
    monto: [null, [Validators.required, Validators.min(0.01)]],
    banco_emisor: ['Banco de la Nación'],
    fecha_pago: ['', Validators.required],
  });

  ngOnInit(): void {
    this.pagoService.getAll().subscribe({
      next: (p) => { this.pagos.set(p); this.calcularKpis(p); this.cargando.set(false); },
      error: () => { const m = this.mockPagos(); this.pagos.set(m); this.calcularKpis(m); this.cargando.set(false); },
    });
  }

  registrarPago(): void {
    if (this.pagoForm.invalid) return;
    this.guardando.set(true);
    this.pagoService.create(this.pagoForm.getRawValue() as unknown as CreatePagoDto).subscribe({
      next: () => { this.guardando.set(false); this.mostrarModalRegistro.set(false); this.ngOnInit(); },
      error: () => { this.guardando.set(false); this.mostrarModalRegistro.set(false); this.ngOnInit(); },
    });
  }

  invalidarPago(pago: PagoTupa): void {
    if (!confirm('¿Desea invalidar este pago?')) return;
    this.pagoService.invalidar(pago.id).subscribe({
      next: () => this.ngOnInit(),
      error: () => this.ngOnInit(),
    });
  }

  formatFecha(f: string): string { return new Date(f).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' }); }

  private calcularKpis(p: PagoTupa[]): void {
    this.totalRecaudado.set(p.filter((x) => x.es_valido).reduce((acc, x) => acc + x.monto, 0));
    this.pagosValidos.set(p.filter((x) => x.es_valido).length);
    this.pagosInvalidados.set(p.filter((x) => !x.es_valido).length);
  }

  private mockPagos(): PagoTupa[] {
    return [
      { id: 1, expediente_id: 1, numero_operacion: '00012345678901', monto: 350.50, banco_emisor: 'Banco de la Nación', fecha_pago: '2026-01-10', es_valido: true, fecha_validacion: '2026-01-10T09:30:00Z', expediente: { id: 1, codigo_expediente: 'HV-2026-0001' } as any },
      { id: 2, expediente_id: 2, numero_operacion: '00023456789012', monto: 175.00, banco_emisor: 'Banco de la Nación', fecha_pago: '2025-12-30', es_valido: true, fecha_validacion: '2025-12-30T11:00:00Z', expediente: { id: 2, codigo_expediente: 'HV-2026-0002' } as any },
      { id: 3, expediente_id: 3, numero_operacion: '00034567890123', monto: 350.50, banco_emisor: 'Banco de la Nación', fecha_pago: '2026-01-20', es_valido: false, fecha_validacion: '2026-01-21T14:00:00Z', expediente: { id: 3, codigo_expediente: 'HV-2026-0003' } as any },
    ];
  }
}
