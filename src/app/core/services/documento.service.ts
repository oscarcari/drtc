import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ExpedienteDocumento, ValidarDocumentoDto, ApiResponse } from '../models';

@Injectable({ providedIn: 'root' })
export class DocumentoService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/documentos`;

  getByExpediente(expediente_id: number): Observable<ExpedienteDocumento[]> {
    return this.http.get<ExpedienteDocumento[]>(`${this.base}/expediente/${expediente_id}`);
  }

  subirDocumento(expediente_id: number, requisito_id: number, archivo: File): Observable<ExpedienteDocumento> {
    const formData = new FormData();
    formData.append('archivo', archivo);
    formData.append('expediente_id', String(expediente_id));
    formData.append('requisito_id', String(requisito_id));
    return this.http.post<ExpedienteDocumento>(`${this.base}/upload`, formData);
  }

  validar(id: number, dto: ValidarDocumentoDto): Observable<ApiResponse<ExpedienteDocumento>> {
    return this.http.patch<ApiResponse<ExpedienteDocumento>>(`${this.base}/${id}/validar`, dto);
  }

  getById(id: number): Observable<ExpedienteDocumento> {
    return this.http.get<ExpedienteDocumento>(`${this.base}/${id}`);
  }
}
