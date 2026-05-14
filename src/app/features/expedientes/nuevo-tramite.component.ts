import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { EmpresaService } from '../../core/services/empresa.service';
import { ExpedienteService } from '../../core/services/expediente.service';
import { VehiculoService } from '../../core/services/vehiculo.service';
import { DocumentoService } from '../../core/services/documento.service';
import { PagoService } from '../../core/services/pago.service';
import { RutaService } from '../../core/services/ruta.service';
import { RequisitoTupaService } from '../../core/services/requisito-tupa.service';
import { RutaAutorizada, RequisitoTupa } from '../../core/models';

@Component({
  selector: 'app-nuevo-tramite',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="animate-fade-in-up space-y-8">

      <!-- HEADER -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-slate-800">Nuevo Trámite</h1>
          <p class="text-slate-500 mt-1">Habilitación Vehicular — DRTC Puno</p>
        </div>
        <div class="flex items-center space-x-2 bg-sky-50 border border-sky-200 rounded-xl px-4 py-2">
          <div class="w-2 h-2 rounded-full bg-sky-500"></div>
          <span class="text-sm font-medium text-sky-700">Paso {{ pasoActual() }} de 4</span>
        </div>
      </div>

      <!-- PROGRESO -->
      <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
        <div class="flex items-center justify-between">
          @for (paso of pasos; track paso.num) {
            <div class="flex items-center" [class.flex-1]="paso.num < 4">
              <div class="flex flex-col items-center">
                <div class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                  [ngClass]="{
                    'bg-sky-500 text-white shadow-lg shadow-sky-200': pasoActual() === paso.num,
                    'bg-emerald-500 text-white': pasoActual() > paso.num,
                    'bg-slate-100 text-slate-400': pasoActual() < paso.num
                  }">
                  @if (pasoActual() > paso.num) {
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  } @else { {{ paso.num }} }
                </div>
                <span class="text-xs mt-2 font-medium"
                  [ngClass]="pasoActual() >= paso.num ? 'text-slate-700' : 'text-slate-400'">{{ paso.label }}</span>
              </div>
              @if (paso.num < 4) {
                <div class="flex-1 h-0.5 mx-4 mt-[-12px]"
                  [ngClass]="pasoActual() > paso.num ? 'bg-emerald-400' : 'bg-slate-200'"></div>
              }
            </div>
          }
        </div>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">

        <!-- ═══ PASO 1: DATOS EMPRESA ═══ -->
        @if (pasoActual() === 1) {
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 space-y-6">
            <div class="flex items-center space-x-3 mb-6">
              <div class="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center">
                <svg class="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h2 class="text-lg font-bold text-slate-800">Datos de la Empresa de Transporte</h2>
                <p class="text-sm text-slate-500">Información del administrado registrado en SUNARP</p>
              </div>
            </div>

            <div formGroupName="empresa" class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">RUC <span class="text-rose-500">*</span></label>
                <input formControlName="ruc" type="text" maxlength="11" placeholder="20123456789"
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('empresa.ruc')" />
                @if (hasError('empresa.ruc', 'required')) { <p class="text-xs text-rose-500 mt-1">RUC obligatorio</p> }
                @if (hasError('empresa.ruc', 'pattern')) { <p class="text-xs text-rose-500 mt-1">RUC debe tener 11 dígitos numéricos</p> }
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Razón Social <span class="text-rose-500">*</span></label>
                <input formControlName="razon_social" type="text" placeholder="EMPRESA DE TRANSPORTES S.A."
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('empresa.razon_social')" />
                @if (hasError('empresa.razon_social', 'required')) { <p class="text-xs text-rose-500 mt-1">Campo obligatorio</p> }
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Representante Legal <span class="text-rose-500">*</span></label>
                <input formControlName="representante_legal" type="text" placeholder="Nombres y Apellidos"
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('empresa.representante_legal')" />
                @if (hasError('empresa.representante_legal', 'required')) { <p class="text-xs text-rose-500 mt-1">Campo obligatorio</p> }
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">DNI del Representante <span class="text-rose-500">*</span></label>
                <input formControlName="dni_representante" type="text" maxlength="8" placeholder="12345678"
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('empresa.dni_representante')" />
                @if (hasError('empresa.dni_representante', 'required')) { <p class="text-xs text-rose-500 mt-1">DNI obligatorio</p> }
                @if (hasError('empresa.dni_representante', 'pattern')) { <p class="text-xs text-rose-500 mt-1">DNI debe tener 8 dígitos</p> }
              </div>

              <div class="md:col-span-2">
                <label class="block text-sm font-semibold text-slate-700 mb-2">Dirección</label>
                <input formControlName="direccion" type="text" placeholder="Jr. Ejemplo N° 123, Puno"
                  class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Celular de Contacto</label>
                <input formControlName="celular" type="tel" maxlength="15" placeholder="951234567"
                  class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500" />
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Correo de Notificación</label>
                <input formControlName="correo_notificacion" type="email" placeholder="empresa@ejemplo.com"
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('empresa.correo_notificacion')" />
                @if (hasError('empresa.correo_notificacion', 'email')) { <p class="text-xs text-rose-500 mt-1">Correo inválido</p> }
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Tipo de Trámite <span class="text-rose-500">*</span></label>
                <select formControlName="tipo_tramite"
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('tipo_tramite')">
                  <option value="">Seleccione tipo...</option>
                  <option value="SUSTITUCION">Sustitución Vehicular</option>
                  <option value="INCREMENTO">Incremento de Flota</option>
                </select>
                @if (hasError('tipo_tramite', 'required')) { <p class="text-xs text-rose-500 mt-1">Seleccione el tipo de trámite</p> }
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Ruta Autorizada <span class="text-rose-500">*</span></label>
                <select formControlName="ruta_id"
                  class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  [ngClass]="getFieldClass('ruta_id')">
                  <option value="">Seleccione ruta...</option>
                  @for (ruta of rutas(); track ruta.id) {
                    <option [value]="ruta.id">{{ ruta.codigo_ruta }} — {{ ruta.nombre_ruta }}</option>
                  }
                </select>
                @if (hasError('ruta_id', 'required')) { <p class="text-xs text-rose-500 mt-1">Seleccione la ruta</p> }
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Prioridad</label>
                <select formControlName="prioridad"
                  class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500">
                  <option value="NORMAL">Normal</option>
                  <option value="URGENTE">Urgente</option>
                </select>
              </div>
            </div>
          </div>
        }

        <!-- ═══ PASO 2: VEHÍCULOS ═══ -->
        @if (pasoActual() === 2) {
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 space-y-6">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
                <div>
                  <h2 class="text-lg font-bold text-slate-800">Vehículos Involucrados</h2>
                  <p class="text-sm text-slate-500">Registre todos los vehículos del trámite (tabla: vehiculos)</p>
                </div>
              </div>
              <button type="button" (click)="agregarVehiculo()"
                class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" /></svg>
                <span>Agregar Vehículo</span>
              </button>
            </div>

            @if (vehiculosArray.length === 0) {
              <div class="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <p class="text-slate-500 font-medium">Sin vehículos registrados</p>
                <p class="text-slate-400 text-sm mt-1">Haga clic en "Agregar Vehículo" para comenzar</p>
              </div>
            }

            <div formArrayName="vehiculos" class="space-y-4">
              @for (v of vehiculosArray.controls; track $index) {
                <div [formGroupName]="$index" class="border border-slate-200 rounded-2xl p-6 bg-slate-50/50">
                  <div class="flex items-center justify-between mb-4">
                    <span class="text-sm font-bold bg-sky-100 text-sky-700 px-3 py-1 rounded-full">Vehículo #{{ $index + 1 }}</span>
                    <button type="button" (click)="eliminarVehiculo($index)"
                      class="text-rose-400 hover:text-rose-600 p-1.5 hover:bg-rose-50 rounded-lg transition-colors">
                      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">Placa <span class="text-rose-500">*</span></label>
                      <input formControlName="placa" type="text" maxlength="10" placeholder="ABC-123"
                        class="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white"
                        [ngClass]="getVehiculoFieldClass($index, 'placa')" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">N° Chasis (VIN)</label>
                      <input formControlName="vin" type="text" maxlength="30" placeholder="JT2AW15E0..."
                        class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">Marca</label>
                      <select formControlName="marca"
                        class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white">
                        <option value="">Seleccionar...</option>
                        <option>TOYOTA</option><option>HYUNDAI</option><option>KIA</option>
                        <option>VOLKSWAGEN</option><option>MERCEDES-BENZ</option><option>VOLVO</option>
                        <option>SCANIA</option><option>MAN</option><option>IVECO</option>
                      </select>
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">Modelo</label>
                      <input formControlName="modelo" type="text" placeholder="Coaster, H350..."
                        class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">Año Fabricación</label>
                      <input formControlName="anio_fabricacion" type="number" [min]="1990" [max]="currentYear"
                        class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">Color</label>
                      <input formControlName="color" type="text" placeholder="BLANCO"
                        class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white" />
                    </div>
                    <div>
                      <label class="block text-xs font-semibold text-slate-600 mb-1.5">Categoría</label>
                      <select formControlName="categoria"
                        class="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 bg-white">
                        <option value="M2">M2 — Bus mediano</option>
                        <option value="M3">M3 — Bus grande</option>
                        <option value="N2">N2 — Camión med.</option>
                        <option value="N3">N3 — Camión grande</option>
                      </select>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }

        <!-- ═══ PASO 3: DOCUMENTOS Y PAGO ═══ -->
        @if (pasoActual() === 3) {
          <div class="space-y-6">
            <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
              <div class="flex items-center space-x-3 mb-6">
                <div class="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h2 class="text-lg font-bold text-slate-800">Requisitos TUPA</h2>
                  <p class="text-sm text-slate-500">Adjunte los documentos requeridos (tabla: expedientes_documentos)</p>
                </div>
              </div>
              <div class="space-y-3">
                @for (req of requisitos(); track req.id) {
                  <div class="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-sky-300 transition-colors bg-slate-50/50">
                    <div class="flex items-center space-x-3">
                      <div class="w-9 h-9 rounded-lg flex items-center justify-center"
                        [ngClass]="req.es_obligatorio ? 'bg-rose-100' : 'bg-slate-100'">
                        <svg class="w-4 h-4" [ngClass]="req.es_obligatorio ? 'text-rose-600' : 'text-slate-500'"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p class="text-sm font-semibold text-slate-800">{{ req.nombre_requisito }}</p>
                        @if (req.descripcion) { <p class="text-xs text-slate-500 mt-0.5">{{ req.descripcion }}</p> }
                      </div>
                      @if (req.es_obligatorio) {
                        <span class="text-xs bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full font-medium">Obligatorio</span>
                      }
                    </div>
                    <div class="flex items-center space-x-3">
                      @if (getArchivoRequisito(req.id)) {
                        <div class="flex items-center space-x-1.5 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
                          <svg class="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                          </svg>
                          <span class="text-xs font-medium text-emerald-700 max-w-[100px] truncate">{{ getArchivoRequisito(req.id)?.name }}</span>
                        </div>
                      }
                      <label [for]="'file-' + req.id" class="cursor-pointer bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors">
                        {{ getArchivoRequisito(req.id) ? 'Cambiar' : 'Adjuntar PDF' }}
                      </label>
                      <input [id]="'file-' + req.id" type="file" accept=".pdf,image/*" class="hidden"
                        (change)="onArchivoSeleccionado($event, req.id)" />
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- PAGO TUPA -->
            <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
              <div class="flex items-center space-x-3 mb-6">
                <div class="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div>
                  <h2 class="text-lg font-bold text-slate-800">Pago TUPA</h2>
                  <p class="text-sm text-slate-500">Voucher del Banco de la Nación (tabla: pagos_tupa)</p>
                </div>
              </div>
              <div formGroupName="pago" class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">N° de Operación <span class="text-rose-500">*</span></label>
                  <input formControlName="numero_operacion" type="text" placeholder="0001234567890"
                    class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    [ngClass]="getFieldClass('pago.numero_operacion')" />
                  @if (hasError('pago.numero_operacion', 'required')) { <p class="text-xs text-rose-500 mt-1">N° operación obligatorio</p> }
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Monto Pagado (S/) <span class="text-rose-500">*</span></label>
                  <input formControlName="monto" type="number" step="0.01" min="0" placeholder="0.00"
                    class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    [ngClass]="getFieldClass('pago.monto')" />
                  @if (hasError('pago.monto', 'required')) { <p class="text-xs text-rose-500 mt-1">Monto obligatorio</p> }
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Banco Emisor</label>
                  <input formControlName="banco_emisor" type="text" readonly
                    class="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm bg-slate-50 text-slate-500 cursor-default" />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-slate-700 mb-2">Fecha de Pago <span class="text-rose-500">*</span></label>
                  <input formControlName="fecha_pago" type="date"
                    class="w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    [ngClass]="getFieldClass('pago.fecha_pago')" />
                  @if (hasError('pago.fecha_pago', 'required')) { <p class="text-xs text-rose-500 mt-1">Fecha obligatoria</p> }
                </div>
              </div>
            </div>
          </div>
        }

        <!-- ═══ PASO 4: CONFIRMACIÓN ═══ -->
        @if (pasoActual() === 4) {
          <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 space-y-6">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <svg class="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 class="text-lg font-bold text-slate-800">Confirmar y Enviar a Mesa de Partes</h2>
                <p class="text-sm text-slate-500">Revise los datos antes de enviar</p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-slate-50 rounded-2xl p-5 space-y-3">
                <h3 class="font-bold text-slate-700 text-xs uppercase tracking-wide">Empresa</h3>
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between"><span class="text-slate-500">RUC</span><span class="font-semibold">{{ form.get('empresa.ruc')?.value }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-500">Razón Social</span><span class="font-semibold truncate ml-4">{{ form.get('empresa.razon_social')?.value }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-500">Representante</span><span class="font-semibold truncate ml-4">{{ form.get('empresa.representante_legal')?.value }}</span></div>
                </div>
              </div>

              <div class="bg-slate-50 rounded-2xl p-5 space-y-3">
                <h3 class="font-bold text-slate-700 text-xs uppercase tracking-wide">Trámite</h3>
                <div class="space-y-2 text-sm">
                  <div class="flex justify-between"><span class="text-slate-500">Tipo</span>
                    <span class="font-semibold px-2 py-0.5 rounded-full text-xs"
                      [ngClass]="form.get('tipo_tramite')?.value === 'INCREMENTO' ? 'bg-sky-100 text-sky-700' : 'bg-violet-100 text-violet-700'">
                      {{ form.get('tipo_tramite')?.value }}
                    </span>
                  </div>
                  <div class="flex justify-between"><span class="text-slate-500">Prioridad</span><span class="font-semibold">{{ form.get('prioridad')?.value }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-500">Vehículos</span><span class="font-semibold">{{ vehiculosArray.length }}</span></div>
                  <div class="flex justify-between"><span class="text-slate-500">Docs. adjuntos</span><span class="font-semibold">{{ archivosRequisitos.size }} / {{ requisitos().length }}</span></div>
                </div>
              </div>
            </div>

            <div class="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 flex items-start space-x-3">
              <svg class="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p class="text-sm font-semibold text-amber-800">Importante</p>
                <p class="text-xs text-amber-600 mt-1">El expediente pasará a Trámite Documentario (TD) para revisión. No podrá modificarlo sin que TD lo devuelva con observaciones.</p>
              </div>
            </div>
          </div>
        }

        <!-- NAVEGACIÓN -->
        <div class="flex items-center justify-between pt-4">
          <button type="button" (click)="retroceder()" [disabled]="pasoActual() === 1"
            class="flex items-center space-x-2 px-6 py-3 border border-slate-300 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            <span>Anterior</span>
          </button>

          @if (pasoActual() < 4) {
            <button type="button" (click)="avanzar()"
              class="flex items-center space-x-2 bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-xl text-sm font-semibold transition-colors">
              <span>Siguiente</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          } @else {
            <button type="submit" [disabled]="form.invalid || enviando()"
              class="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              @if (enviando()) {
                <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              } @else {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              }
              <span>{{ enviando() ? 'Enviando...' : 'Enviar a Mesa de Partes' }}</span>
            </button>
          }
        </div>
      </form>
    </div>
  `,
  styles: [`
    @keyframes fade-in-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    .animate-fade-in-up { animation: fade-in-up 0.4s ease-out; }
  `]
})
export class NuevoTramiteComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private rutaService = inject(RutaService);
  private requisitoService = inject(RequisitoTupaService);

  pasoActual = signal(1);
  enviando = signal(false);
  rutas = signal<RutaAutorizada[]>([]);
  requisitos = signal<RequisitoTupa[]>([]);
  archivosRequisitos = new Map<number, File>();
  currentYear = new Date().getFullYear();

  pasos = [
    { num: 1, label: 'Empresa' },
    { num: 2, label: 'Vehículos' },
    { num: 3, label: 'Documentos' },
    { num: 4, label: 'Confirmar' },
  ];

  form: FormGroup = this.fb.group({
    empresa: this.fb.group({
      ruc: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
      razon_social: ['', Validators.required],
      representante_legal: ['', Validators.required],
      dni_representante: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      direccion: [''],
      celular: [''],
      correo_notificacion: ['', Validators.email],
    }),
    tipo_tramite: ['', Validators.required],
    ruta_id: ['', Validators.required],
    prioridad: ['NORMAL'],
    vehiculos: this.fb.array([]),
    pago: this.fb.group({
      numero_operacion: ['', Validators.required],
      monto: [null, [Validators.required, Validators.min(0.01)]],
      banco_emisor: [{ value: 'Banco de la Nación', disabled: true }],
      fecha_pago: ['', Validators.required],
    }),
  });

  get vehiculosArray(): FormArray {
    return this.form.get('vehiculos') as FormArray;
  }

  ngOnInit(): void {
    this.rutaService.getActivas().subscribe({
      next: (r) => this.rutas.set(r),
      error: () => this.rutas.set([
        { id: 1, codigo_ruta: 'PUN-JUL-001', nombre_ruta: 'Puno – Juliaca', itinerario: 'Puno → Juliaca', estado_ruta: 'ACTIVA' },
        { id: 2, codigo_ruta: 'PUN-LAM-002', nombre_ruta: 'Puno – Lampa', itinerario: 'Puno → Lampa', estado_ruta: 'ACTIVA' },
        { id: 3, codigo_ruta: 'JUL-AZA-003', nombre_ruta: 'Juliaca – Azángaro', itinerario: 'Juliaca → Azángaro', estado_ruta: 'ACTIVA' },
      ]),
    });
    this.requisitoService.getAll().subscribe({
      next: (r) => this.requisitos.set(r),
      error: () => this.requisitos.set([
        { id: 1, nombre_requisito: 'Solicitud dirigida al Director', es_obligatorio: true, descripcion: 'Formato según TUPA vigente' },
        { id: 2, nombre_requisito: 'SOAT vigente', es_obligatorio: true, descripcion: 'Seguro Obligatorio de Accidentes de Tránsito' },
        { id: 3, nombre_requisito: 'CITV vigente', es_obligatorio: true, descripcion: 'Certificado de Inspección Técnica Vehicular' },
        { id: 4, nombre_requisito: 'Voucher de pago TUPA', es_obligatorio: true, descripcion: 'Constancia de pago en Banco de la Nación' },
        { id: 5, nombre_requisito: 'Tarjeta de Propiedad', es_obligatorio: true, descripcion: 'Copia legalizada' },
        { id: 6, nombre_requisito: 'Poder del Representante Legal', es_obligatorio: false, descripcion: 'Si actúa en representación' },
      ]),
    });
  }

  agregarVehiculo(): void {
    this.vehiculosArray.push(this.fb.group({
      placa: ['', Validators.required],
      vin: [''],
      marca: [''],
      modelo: [''],
      anio_fabricacion: [this.currentYear],
      color: [''],
      categoria: ['M2'],
    }));
  }

  eliminarVehiculo(i: number): void {
    this.vehiculosArray.removeAt(i);
  }

  onArchivoSeleccionado(event: Event, requisitoId: number): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.archivosRequisitos.set(requisitoId, input.files[0]);
    }
  }

  getArchivoRequisito(id: number): File | undefined {
    return this.archivosRequisitos.get(id);
  }

  avanzar(): void {
    if (this.pasoActual() === 1) {
      const empresaGroup = this.form.get('empresa') as FormGroup;
      empresaGroup.markAllAsTouched();
      this.form.get('tipo_tramite')?.markAsTouched();
      this.form.get('ruta_id')?.markAsTouched();
      if (empresaGroup.invalid || this.form.get('tipo_tramite')?.invalid || this.form.get('ruta_id')?.invalid) return;
    }
    if (this.pasoActual() === 2 && this.vehiculosArray.length === 0) return;
    if (this.pasoActual() < 4) this.pasoActual.update((v) => v + 1);
  }

  retroceder(): void {
    if (this.pasoActual() > 1) this.pasoActual.update((v) => v - 1);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.enviando.set(true);
    // TODO: llamar al backend — empresaService.create() → expedienteService.create() → vehiculoService.create() × N → documentoService.subirDocumento() × N → pagoService.create()
    setTimeout(() => {
      this.enviando.set(false);
      this.router.navigate(['/app/mis-expedientes']);
    }, 1800);
  }

  getFieldClass(path: string): string {
    const c = this.form.get(path);
    if (!c || !c.touched) return 'border-slate-200';
    return c.invalid ? 'border-rose-400 bg-rose-50' : 'border-emerald-400';
  }

  getVehiculoFieldClass(index: number, field: string): string {
    const c = (this.vehiculosArray.at(index) as FormGroup)?.get(field);
    if (!c || !c.touched) return 'border-slate-200';
    return c.invalid ? 'border-rose-400' : 'border-emerald-400';
  }

  hasError(path: string, error: string): boolean {
    const c = this.form.get(path);
    return !!(c?.hasError(error) && c.touched);
  }
}
