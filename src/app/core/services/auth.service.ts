import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginDto, LoginResponseDto, BackendUserInfo } from '../models';

export type Role = 'ADMINISTRADO' | 'TD' | 'SDT' | 'DCT' | 'OAJ' | 'DRTC' | 'ADMIN';

export interface AuthUser {
  id: number;
  nombre: string;
  nombre_completo: string;
  rol: Role;
  oficina: string;
  oficina_id: number | null;
  avatarInitials: string;
  dni: string;
}

const TOKEN_KEY = 'drtc_access_token';
const USER_KEY = 'drtc_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  currentUser = signal<AuthUser | null>(this.loadUserFromStorage());
  isAuthenticated = computed(() => this.currentUser() !== null);

  private mockUsers: Record<Role, AuthUser> = {
    ADMINISTRADO: { id: 1, nombre: 'Juan Administrado', nombre_completo: 'Juan Carlos Administrado Quispe', rol: 'ADMINISTRADO', oficina: 'Externo', oficina_id: null, avatarInitials: 'JA', dni: '12345678' },
    TD: { id: 2, nombre: 'Ana Trámite', nombre_completo: 'Ana María Trámite Flores', rol: 'TD', oficina: 'Trámite Documentario', oficina_id: 2, avatarInitials: 'AT', dni: '23456789' },
    SDT: { id: 3, nombre: 'Carlos Evaluador', nombre_completo: 'Carlos Roberto Evaluador Puma', rol: 'SDT', oficina: 'Subdirección de Transportes', oficina_id: 3, avatarInitials: 'CE', dni: '34567890' },
    DCT: { id: 4, nombre: 'Luis Director CT', nombre_completo: 'Luis Miguel Director Mamani', rol: 'DCT', oficina: 'Circulación Terrestre', oficina_id: 4, avatarInitials: 'LD', dni: '45678901' },
    OAJ: { id: 5, nombre: 'María Abogada', nombre_completo: 'María Elena Abogada Ccopa', rol: 'OAJ', oficina: 'Asesoría Jurídica', oficina_id: 5, avatarInitials: 'MA', dni: '56789012' },
    DRTC: { id: 6, nombre: 'Dr. Roberto', nombre_completo: 'Dr. Roberto Aurelio Director Condori', rol: 'DRTC', oficina: 'Director DRTC', oficina_id: 6, avatarInitials: 'DR', dni: '67890123' },
    ADMIN: { id: 7, nombre: 'Admin Sistema', nombre_completo: 'Administrador del Sistema DRTC', rol: 'ADMIN', oficina: 'Sistemas TI', oficina_id: null, avatarInitials: 'AS', dni: '78901234' },
  };

  login(rol: Role): void {
    const user = this.mockUsers[rol];
    this.currentUser.set(user);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(TOKEN_KEY, `mock-token-${rol.toLowerCase()}`);
  }

  loginReal(credentials: LoginDto): Observable<LoginResponseDto> {
    return this.http
      .post<LoginResponseDto>(`${environment.apiUrl}/auth/login`, credentials)
      .pipe(
        tap((response) => {
          localStorage.setItem(TOKEN_KEY, response.access_token);
          const u: BackendUserInfo = response.user;
          const authUser: AuthUser = {
            id: u.id,
            nombre: u.nombre_completo.split(' ')[0],
            nombre_completo: u.nombre_completo,
            rol: (u.rol ?? 'ADMINISTRADO') as Role,
            oficina: this.oficinaLabel(u.oficina_id),
            oficina_id: u.oficina_id,
            avatarInitials: u.nombre_completo.substring(0, 2).toUpperCase(),
            dni: u.dni,
          };
          localStorage.setItem(USER_KEY, JSON.stringify(authUser));
          this.currentUser.set(authUser);
        })
      );
  }

  private oficinaLabel(oficina_id: number | null): string {
    const map: Record<number, string> = {
      1: 'Mesa de Partes',
      2: 'Trámite Documentario',
      3: 'Sub-Dirección de Transporte',
      4: 'Dir. Circulación y Transporte',
      5: 'Asesoría Jurídica',
      6: 'Dirección Regional DRTC',
    };
    return oficina_id != null ? (map[oficina_id] ?? `Oficina ${oficina_id}`) : 'Sin oficina';
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
  }

  private loadUserFromStorage(): AuthUser | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  }
}
