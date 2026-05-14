import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TucEmision, EmitirTucDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class TucService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/tuc`;

  getAll(): Observable<TucEmision[]> {
    return this.http.get<TucEmision[]>(this.base);
  }

  getById(id: number): Observable<TucEmision> {
    return this.http.get<TucEmision>(`${this.base}/${id}`);
  }

  getByExpediente(expediente_id: number): Observable<TucEmision[]> {
    return this.http.get<TucEmision[]>(`${this.base}/expediente/${expediente_id}`);
  }

  getByVehiculo(vehiculo_id: number): Observable<TucEmision[]> {
    return this.http.get<TucEmision[]>(`${this.base}/vehiculo/${vehiculo_id}`);
  }

  emitir(dto: EmitirTucDto): Observable<TucEmision> {
    return this.http.post<TucEmision>(this.base, dto);
  }

  registrarImpresion(id: number): Observable<ApiResponse<TucEmision>> {
    return this.http.patch<ApiResponse<TucEmision>>(`${this.base}/${id}/imprimir`, {});
  }

  descargar(id: number): Observable<Blob> {
    return this.http.get(`${this.base}/${id}/pdf`, { responseType: 'blob' });
  }
}
