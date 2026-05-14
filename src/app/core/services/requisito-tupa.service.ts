import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequisitoTupa, CreateRequisitoTupaDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class RequisitoTupaService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/requisitos-tupa`;

  getAll(): Observable<RequisitoTupa[]> {
    return this.http.get<RequisitoTupa[]>(this.base);
  }

  getObligatorios(): Observable<RequisitoTupa[]> {
    return this.http.get<RequisitoTupa[]>(`${this.base}?es_obligatorio=true`);
  }

  create(dto: CreateRequisitoTupaDto): Observable<RequisitoTupa> {
    return this.http.post<RequisitoTupa>(this.base, dto);
  }

  update(id: number, dto: Partial<CreateRequisitoTupaDto>): Observable<RequisitoTupa> {
    return this.http.patch<RequisitoTupa>(`${this.base}/${id}`, dto);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/${id}`);
  }
}
