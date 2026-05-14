import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Resolucion, FirmaDigitalLog, CreateResolucionDto, FirmarResolucionDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class ResolucionService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/resoluciones`;

  getAll(): Observable<Resolucion[]> {
    return this.http.get<Resolucion[]>(this.base);
  }

  getPendientesFirma(): Observable<Resolucion[]> {
    return this.http.get<Resolucion[]>(`${this.base}/pendientes-firma`);
  }

  getById(id: number): Observable<Resolucion> {
    return this.http.get<Resolucion>(`${this.base}/${id}`);
  }

  getByExpediente(expediente_id: number): Observable<Resolucion> {
    return this.http.get<Resolucion>(`${this.base}/expediente/${expediente_id}`);
  }

  create(dto: CreateResolucionDto): Observable<Resolucion> {
    return this.http.post<Resolucion>(this.base, dto);
  }

  firmar(dto: FirmarResolucionDto): Observable<ApiResponse<Resolucion>> {
    return this.http.post<ApiResponse<Resolucion>>(`${this.base}/firmar`, dto);
  }

  getLogFirmas(resolucion_id: number): Observable<FirmaDigitalLog[]> {
    return this.http.get<FirmaDigitalLog[]>(`${this.base}/${resolucion_id}/firmas`);
  }

  descargarPdf(id: number): Observable<Blob> {
    return this.http.get(`${this.base}/${id}/pdf`, { responseType: 'blob' });
  }
}
