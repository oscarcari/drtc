import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Vehiculo, CreateVehiculoDto, UpdateVehiculoDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class VehiculoService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/vehiculos`;

  getAll(): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(this.base);
  }

  getById(id: number): Observable<Vehiculo> {
    return this.http.get<Vehiculo>(`${this.base}/${id}`);
  }

  getByExpediente(expediente_id: number): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(`${this.base}/expediente/${expediente_id}`);
  }

  getByPlaca(placa: string): Observable<Vehiculo> {
    return this.http.get<Vehiculo>(`${this.base}/placa/${placa}`);
  }

  create(dto: CreateVehiculoDto): Observable<Vehiculo> {
    return this.http.post<Vehiculo>(this.base, dto);
  }

  update(id: number, dto: UpdateVehiculoDto): Observable<Vehiculo> {
    return this.http.patch<Vehiculo>(`${this.base}/${id}`, dto);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.base}/${id}`);
  }
}
