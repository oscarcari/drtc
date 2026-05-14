import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Notificacion, ApiResponse } from '../models';
import { MaybePaginated, unwrapArray } from './response-utils';

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/notificaciones`;

  noLeidas = signal<number>(0);

  getMias(): Observable<Notificacion[]> {
    return this.http.get<MaybePaginated<Notificacion>>(this.base).pipe(
      map(unwrapArray),
      tap((items) => this.noLeidas.set(items.filter((n) => !n.leido).length))
    );
  }

  marcarLeida(id: number): Observable<ApiResponse<Notificacion>> {
    return this.http.patch<ApiResponse<Notificacion>>(`${this.base}/${id}/leer`, {}).pipe(
      tap(() => this.noLeidas.update((v) => Math.max(0, v - 1)))
    );
  }

  marcarTodasLeidas(): Observable<ApiResponse<void>> {
    return this.http.patch<ApiResponse<void>>(`${this.base}/leer-todas`, {}).pipe(
      tap(() => this.noLeidas.set(0))
    );
  }
}
