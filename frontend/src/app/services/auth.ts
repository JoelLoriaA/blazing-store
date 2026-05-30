import { Injectable, signal } from '@angular/core';

const ADMIN_SESSION_KEY = 'blazing_admin_session';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly adminAutenticado = signal(this.leerSesionAdmin());

  estaAutenticadoComoAdmin(): boolean {
    return this.adminAutenticado();
  }

  iniciarSesionAdmin(usuario: string, password: string, recordarSesion: boolean): boolean {
    const credencialesValidas = usuario.trim() === 'admin' && password === '123';

    if (!credencialesValidas) {
      return false;
    }

    this.adminAutenticado.set(true);

    if (recordarSesion) {
      window.localStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } else {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    }

    return true;
  }

  cerrarSesionAdmin(): void {
    this.adminAutenticado.set(false);
    window.localStorage.removeItem(ADMIN_SESSION_KEY);
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }

  private leerSesionAdmin(): boolean {
    return (
      window.localStorage.getItem(ADMIN_SESSION_KEY) === 'true' ||
      window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
    );
  }
}
