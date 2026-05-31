import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, of, switchMap, tap, throwError } from 'rxjs';

import { apiUrl } from '../core/services/api-config';
import { API_ENDPOINTS } from '../core/services/api-endpoints';

export const AUTH_TOKEN_KEY = 'blazing_auth_token';
const AUTH_USER_KEY = 'blazing_auth_user';

type RolUsuario = 'ROLE_ADMIN' | 'ROLE_CLIENTE' | string;

export interface UsuarioSesion {
  token: string;
  correo: string;
  nombre: string;
  rol: RolUsuario;
}

export interface RegistroClienteRequest {
  nombre: string;
  correo: string;
  password: string;
  cedula: string;
  telefono: string;
}

interface RegistroClienteResponse {
  idCliente: number;
  mensaje: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly http = inject(HttpClient);
  private readonly usuarioSignal = signal<UsuarioSesion | null>(this.leerUsuarioGuardado());
  private readonly adminAutenticadoSignal = signal(false);
  private readonly clienteAutenticadoSignal = signal(false);
  private readonly nombreSesionSignal = signal('');

  readonly usuarioSesion = this.usuarioSignal.asReadonly();
  readonly adminAutenticado = this.adminAutenticadoSignal.asReadonly();
  readonly clienteAutenticado = this.clienteAutenticadoSignal.asReadonly();
  readonly nombreSesion = this.nombreSesionSignal.asReadonly();

  constructor() {
    this.sincronizarSesion(this.usuarioSignal());
  }

  estaAutenticadoComoAdmin(): boolean {
    return this.usuarioSignal()?.rol === 'ROLE_ADMIN';
  }

  iniciarSesionCliente(correo: string, password: string): Observable<UsuarioSesion> {
    return this.login(correo, password).pipe(
      switchMap((usuario) => {
        if (usuario.rol !== 'ROLE_CLIENTE') {
          this.cerrarSesion();
          return throwError(() => new Error('Esta cuenta no tiene rol de cliente.'));
        }

        return this.emitirUsuario(usuario);
      })
    );
  }

  iniciarSesionAdmin(correo: string, password: string): Observable<UsuarioSesion> {
    return this.login(correo, password).pipe(
      switchMap((usuario) => {
        if (usuario.rol !== 'ROLE_ADMIN') {
          this.cerrarSesion();
          return throwError(() => new Error('Esta cuenta no tiene rol de administrador.'));
        }

        return this.emitirUsuario(usuario);
      })
    );
  }

  registrarCliente(datos: RegistroClienteRequest): Observable<RegistroClienteResponse> {
    return this.http.post<RegistroClienteResponse>(
      apiUrl(API_ENDPOINTS.auth.register),
      datos
    );
  }

  registrarClienteEIniciarSesion(datos: RegistroClienteRequest): Observable<UsuarioSesion> {
    return this.registrarCliente(datos).pipe(
      switchMap(() => this.iniciarSesionCliente(datos.correo, datos.password))
    );
  }

  cerrarSesionCliente(): void {
    if (this.usuarioSignal()?.rol === 'ROLE_CLIENTE') {
      this.cerrarSesion();
    }
  }

  cerrarSesionAdmin(): void {
    if (this.usuarioSignal()?.rol === 'ROLE_ADMIN') {
      this.cerrarSesion();
    }
  }

  cerrarSesion(): void {
    this.usuarioSignal.set(null);
    window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
    window.sessionStorage.removeItem(AUTH_USER_KEY);
    this.sincronizarSesion(null);
  }

  private login(correo: string, password: string): Observable<UsuarioSesion> {
    return this.http.post<UsuarioSesion>(
      apiUrl(API_ENDPOINTS.auth.login),
      { correo: correo.trim(), password }
    ).pipe(
      tap((usuario) => {
        this.usuarioSignal.set(usuario);
        window.sessionStorage.setItem(AUTH_TOKEN_KEY, usuario.token);
        window.sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(usuario));
        this.sincronizarSesion(usuario);
      })
    );
  }

  private emitirUsuario(usuario: UsuarioSesion): Observable<UsuarioSesion> {
    return of(usuario);
  }

  private leerUsuarioGuardado(): UsuarioSesion | null {
    const usuarioJson = window.sessionStorage.getItem(AUTH_USER_KEY);

    if (!usuarioJson) {
      return null;
    }

    try {
      return JSON.parse(usuarioJson) as UsuarioSesion;
    } catch {
      window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
      window.sessionStorage.removeItem(AUTH_USER_KEY);
      return null;
    }
  }

  private sincronizarSesion(usuario: UsuarioSesion | null): void {
    this.adminAutenticadoSignal.set(usuario?.rol === 'ROLE_ADMIN');
    this.clienteAutenticadoSignal.set(usuario?.rol === 'ROLE_CLIENTE');
    this.nombreSesionSignal.set(usuario?.nombre ?? '');
  }
}
