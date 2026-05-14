import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Usuario, CreateUsuarioDto, UpdateUsuarioDto, UsuarioFilter, ApiResponse } from '../models';
import { MaybePaginated, unwrapArray } from './response-utils';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/usuarios`;

  getAll(filter?: UsuarioFilter): Observable<Usuario[]> {
    let params = new HttpParams();
    if (filter) {
      Object.entries(filter).forEach(([k, v]) => {
        if (v !== undefined && v !== null) params = params.set(k, String(v));
      });
    }
    return this.http.get<MaybePaginated<Usuario>>(this.base, { params }).pipe(map(unwrapArray));
  }

  getById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.base}/${id}`);
  }

  create(dto: CreateUsuarioDto): Observable<Usuario> {
    return this.http.post<Usuario>(this.base, dto);
  }

  update(id: number, dto: UpdateUsuarioDto): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.base}/${id}`, dto);
  }

  toggleActivo(id: number): Observable<ApiResponse<Usuario>> {
    return this.http.patch<ApiResponse<Usuario>>(`${this.base}/${id}/toggle-activo`, {});
  }

  resetPassword(id: number): Observable<ApiResponse<{ password_temporal: string }>> {
    return this.http.post<ApiResponse<{ password_temporal: string }>>(`${this.base}/${id}/reset-password`, {});
  }
}
