import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PagoTupa, CreatePagoDto, ApiResponse } from '../models';
import { MaybePaginated, unwrapArray } from './response-utils';

@Injectable({ providedIn: 'root' })
export class PagoService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/pagos`;

  getAll(): Observable<PagoTupa[]> {
    return this.http.get<MaybePaginated<PagoTupa>>(this.base).pipe(map(unwrapArray));
  }

  getByExpediente(expediente_id: number): Observable<PagoTupa[]> {
    return this.http.get<PagoTupa[]>(`${this.base}/expediente/${expediente_id}`);
  }

  getByNumeroOperacion(numero: string): Observable<PagoTupa> {
    return this.http.get<PagoTupa>(`${this.base}/operacion/${numero}`);
  }

  create(dto: CreatePagoDto): Observable<PagoTupa> {
    return this.http.post<PagoTupa>(this.base, dto);
  }

  invalidar(id: number): Observable<ApiResponse<PagoTupa>> {
    return this.http.patch<ApiResponse<PagoTupa>>(`${this.base}/${id}/invalidar`, {});
  }
}
