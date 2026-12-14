import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, switchMap } from 'rxjs';

import { Direccion } from '../core/models/direccion.model';
import { apiUrl } from '../core/services/api-config';
import { API_ENDPOINTS } from '../core/services/api-endpoints';

export interface DireccionDto {
  provincia: string;
  canton: string;
  distrito: string;
  detalle: string;
  principal: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class DireccionService {
  private readonly http = inject(HttpClient);

  listarDirecciones(): Observable<Direccion[]> {
    return this.http.get<Direccion[]>(apiUrl(API_ENDPOINTS.direcciones.listar));
  }

  agregarDireccion(dto: DireccionDto): Observable<Direccion[]> {
    return this.http.post<unknown>(
      apiUrl(API_ENDPOINTS.direcciones.crear),
      dto
    ).pipe(
      switchMap(() => this.listarDirecciones())
    );
  }

  editarDireccion(id: number, dto: DireccionDto): Observable<Direccion[]> {
    return this.http.put<unknown>(
      apiUrl(API_ENDPOINTS.direcciones.editar(id)),
      dto
    ).pipe(
      switchMap(() => this.listarDirecciones())
    );
  }

  eliminarDireccion(id: number): Observable<Direccion[]> {
    return this.http.delete<unknown>(
      apiUrl(API_ENDPOINTS.direcciones.eliminar(id))
    ).pipe(
      switchMap(() => this.listarDirecciones())
    );
  }

  marcarPrincipal(id: number): Observable<Direccion[]> {
    return this.http.put<unknown>(
      apiUrl(API_ENDPOINTS.direcciones.principal(id)),
      null
    ).pipe(
      switchMap(() => this.listarDirecciones())
    );
  }
}
