import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EmpresaTransporte, CreateEmpresaDto, UpdateEmpresaDto, ApiResponse } from '../models';
import { MaybePaginated, unwrapArray } from './response-utils';

@Injectable({ providedIn: 'root' })
export class EmpresaService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/empresas`;

  getAll(): Observable<EmpresaTransporte[]> {
    return this.http.get<MaybePaginated<EmpresaTransporte>>(this.base).pipe(map(unwrapArray));
  }

  getById(id: number): Observable<EmpresaTransporte> {
    return this.http.get<EmpresaTransporte>(`${this.base}/${id}`);
  }

  getByRuc(ruc: string): Observable<EmpresaTransporte> {
    return this.http.get<EmpresaTransporte>(`${this.base}/ruc/${ruc}`);
  }

  create(dto: CreateEmpresaDto): Observable<EmpresaTransporte> {
    return this.http.post<EmpresaTransporte>(this.base, dto);
  }

  update(id: number, dto: UpdateEmpresaDto): Observable<EmpresaTransporte> {
    return this.http.patch<EmpresaTransporte>(`${this.base}/${id}`, dto);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/${id}`);
  }
}
