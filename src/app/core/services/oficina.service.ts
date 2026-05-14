import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Oficina, Rol, ConfiguracionPlazo, CreateConfiguracionPlazoDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class OficinaService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}`;

  getOficinas(): Observable<Oficina[]> {
    return this.http.get<Oficina[]>(`${this.base}/oficinas`);
  }

  getRoles(): Observable<Rol[]> {
    return this.http.get<Rol[]>(`${this.base}/roles`);
  }

  getConfiguracionPlazos(): Observable<ConfiguracionPlazo[]> {
    return this.http.get<ConfiguracionPlazo[]>(`${this.base}/configuracion-plazos`);
  }

  createConfiguracion(dto: CreateConfiguracionPlazoDto): Observable<ConfiguracionPlazo> {
    return this.http.post<ConfiguracionPlazo>(`${this.base}/configuracion-plazos`, dto);
  }

  updateConfiguracion(id: number, dto: Partial<CreateConfiguracionPlazoDto>): Observable<ConfiguracionPlazo> {
    return this.http.patch<ConfiguracionPlazo>(`${this.base}/configuracion-plazos/${id}`, dto);
  }

  deleteConfiguracion(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/configuracion-plazos/${id}`);
  }
}
