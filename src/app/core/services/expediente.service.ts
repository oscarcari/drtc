import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Expediente,
  CreateExpedienteDto,
  ExpedienteFilter,
  PaginatedResponse,
  ApiResponse,
  DerivarExpedienteDto,
} from '../models';

@Injectable({ providedIn: 'root' })
export class ExpedienteService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/expedientes`;

  getAll(filter?: ExpedienteFilter): Observable<PaginatedResponse<Expediente>> {
    let params = new HttpParams();
    if (filter) {
      Object.entries(filter).forEach(([k, v]) => {
        if (v !== undefined && v !== null) params = params.set(k, String(v));
      });
    }
    return this.http.get<PaginatedResponse<Expediente>>(this.base, { params });
  }

  getById(id: number): Observable<Expediente> {
    return this.http.get<Expediente>(`${this.base}/${id}`);
  }

  getByCodigo(codigo: string): Observable<Expediente> {
    return this.http.get<Expediente>(`${this.base}/codigo/${codigo}`);
  }

  getByOficina(oficina_id: number): Observable<Expediente[]> {
    return this.http.get<Expediente[]>(`${this.base}/oficina/${oficina_id}`);
  }

  getMisExpedientes(empresa_id: number): Observable<Expediente[]> {
    return this.http.get<Expediente[]>(`${this.base}/empresa/${empresa_id}`);
  }

  create(dto: CreateExpedienteDto): Observable<Expediente> {
    return this.http.post<Expediente>(this.base, dto);
  }

  derivar(dto: DerivarExpedienteDto): Observable<ApiResponse<Expediente>> {
    return this.http.post<ApiResponse<Expediente>>(`${this.base}/derivar`, dto);
  }

  observar(id: number, comentario: string): Observable<ApiResponse<Expediente>> {
    return this.http.patch<ApiResponse<Expediente>>(`${this.base}/${id}/observar`, { comentario });
  }

  aprobar(id: number): Observable<ApiResponse<Expediente>> {
    return this.http.patch<ApiResponse<Expediente>>(`${this.base}/${id}/aprobar`, {});
  }

  rechazar(id: number, motivo: string): Observable<ApiResponse<Expediente>> {
    return this.http.patch<ApiResponse<Expediente>>(`${this.base}/${id}/rechazar`, { motivo });
  }

  getEstadisticas(): Observable<{ total: number; por_estado: Record<string, number>; por_tipo: Record<string, number> }> {
    return this.http.get<any>(`${this.base}/estadisticas`);
  }
}
