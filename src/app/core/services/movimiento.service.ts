import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HistorialMovimiento } from '../models';

@Injectable({ providedIn: 'root' })
export class MovimientoService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/movimientos`;

  getByExpediente(expediente_id: number): Observable<HistorialMovimiento[]> {
    return this.http.get<HistorialMovimiento[]>(`${this.base}/expediente/${expediente_id}`);
  }

  registrarRecepcion(movimiento_id: number): Observable<HistorialMovimiento> {
    return this.http.patch<HistorialMovimiento>(`${this.base}/${movimiento_id}/recibir`, {});
  }
}
