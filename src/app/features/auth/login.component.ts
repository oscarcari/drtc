import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">

      <!-- LOGO -->
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        <div class="flex justify-center">
          <div class="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/40 ring-4 ring-sky-500/20">
            <span class="text-white text-3xl font-black tracking-tighter">V</span>
          </div>
        </div>
        <h2 class="mt-5 text-center text-3xl font-extrabold text-white tracking-tight">
          DRTC <span class="text-sky-400">Puno</span>
        </h2>
        <p class="mt-2 text-center text-xs text-slate-400 font-semibold uppercase tracking-widest">
          Sistema de Habilitación Vehicular
        </p>
      </div>

      <!-- CARD -->
      <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl shadow-2xl px-8 py-10">

          <h3 class="text-lg font-bold text-white text-center mb-1">Iniciar Sesión</h3>
          <p class="text-xs text-slate-400 text-center mb-8">Ingresa tus credenciales institucionales</p>

          <!-- ALERTA ERROR -->
          @if (errorMsg()) {
            <div class="mb-5 flex items-start space-x-3 bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-3">
              <svg class="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p class="text-sm text-rose-300">{{ errorMsg() }}</p>
            </div>
          }

          <!-- FORMULARIO -->
          <form [formGroup]="loginForm" (ngSubmit)="onLogin()" class="space-y-5" autocomplete="off">

            <!-- DNI -->
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">
                DNI <span class="text-rose-400">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <svg class="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <input
                  formControlName="dni"
                  type="text"
                  maxlength="8"
                  inputmode="numeric"
                  placeholder="12345678"
                  autocomplete="username"
                  class="w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 transition-all"
                  [ngClass]="dniInvalido()
                    ? 'border-rose-500/50 focus:ring-rose-500/30 focus:border-rose-500'
                    : 'border-white/10 focus:ring-sky-500/30 focus:border-sky-500'" />
              </div>
              @if (dniInvalido()) {
                <p class="mt-1.5 text-xs text-rose-400">Ingresa exactamente 8 dígitos numéricos</p>
              }
            </div>

            <!-- CONTRASEÑA -->
            <div>
              <label class="block text-xs font-semibold text-slate-300 mb-2">
                Contraseña <span class="text-rose-400">*</span>
              </label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <svg class="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  formControlName="password"
                  [type]="mostrarPassword() ? 'text' : 'password'"
                  placeholder="••••••••"
                  autocomplete="current-password"
                  class="w-full pl-10 pr-10 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 transition-all"
                  [ngClass]="passwordInvalido()
                    ? 'border-rose-500/50 focus:ring-rose-500/30 focus:border-rose-500'
                    : 'border-white/10 focus:ring-sky-500/30 focus:border-sky-500'" />
                <button type="button" (click)="mostrarPassword.set(!mostrarPassword())"
                  class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors">
                  @if (mostrarPassword()) {
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21" />
                    </svg>
                  } @else {
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  }
                </button>
              </div>
              @if (passwordInvalido()) {
                <p class="mt-1.5 text-xs text-rose-400">La contraseña es obligatoria</p>
              }
            </div>

            <!-- BOTÓN -->
            <button
              type="submit"
              [disabled]="loginForm.invalid || cargando()"
              class="w-full flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
              [ngClass]="loginForm.invalid || cargando()
                ? 'bg-sky-600/50 text-sky-300 cursor-not-allowed'
                : 'bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50'">
              @if (cargando()) {
                <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Autenticando...</span>
              } @else {
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                <span>Ingresar al Sistema</span>
              }
            </button>

          </form>

          <!-- FOOTER -->
          <div class="mt-8 pt-6 border-t border-white/5 space-y-1 text-center">
            <p class="text-xs text-slate-500">
              Uso exclusivo — Dirección Regional de Transportes y Comunicaciones Puno
            </p>
            <p class="text-xs text-slate-600">¿Problemas de acceso? Contacta al administrador del sistema</p>
          </div>

        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  cargando = signal(false);
  errorMsg = signal('');
  mostrarPassword = signal(false);

  loginForm = this.fb.group({
    dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
    password: ['', Validators.required],
  });

  dniInvalido(): boolean {
    const c = this.loginForm.get('dni')!;
    return c.invalid && c.touched;
  }

  passwordInvalido(): boolean {
    const c = this.loginForm.get('password')!;
    return c.invalid && c.touched;
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.errorMsg.set('');

    const { dni, password } = this.loginForm.getRawValue();

    this.authService.loginReal({ dni: dni!, password: password! }).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/app/dashboard']);
      },
      error: (err) => {
        this.cargando.set(false);
        if (err.status === 401) {
          this.errorMsg.set('DNI o contraseña incorrectos. Verifica tus credenciales.');
        } else if (err.status === 0) {
          this.errorMsg.set('No se pudo conectar al servidor. Verifica tu conexión.');
        } else {
          this.errorMsg.set('Error inesperado. Intenta nuevamente en unos momentos.');
        }
      },
    });
  }
}
