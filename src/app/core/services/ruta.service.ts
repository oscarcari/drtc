import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RutaAutorizada, CreateRutaDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class RutaService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/rutas`;

  getAll(): Observable<RutaAutorizada[]> {
    return this.http.get<RutaAutorizada[]>(this.base);
  }

  getActivas(): Observable<RutaAutorizada[]> {
    return this.http.get<RutaAutorizada[]>(`${this.base}?estado_ruta=ACTIVA`);
  }

  getById(id: number): Observable<RutaAutorizada> {
    return this.http.get<RutaAutorizada>(`${this.base}/${id}`);
  }

  create(dto: CreateRutaDto): Observable<RutaAutorizada> {
    return this.http.post<RutaAutorizada>(this.base, dto);
  }

  update(id: number, dto: Partial<CreateRutaDto>): Observable<RutaAutorizada> {
    return this.http.patch<RutaAutorizada>(`${this.base}/${id}`, dto);
  }

  toggleEstado(id: number): Observable<ApiResponse<RutaAutorizada>> {
    return this.http.patch<ApiResponse<RutaAutorizada>>(`${this.base}/${id}/toggle-estado`, {});
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/${id}`);
  }
}
