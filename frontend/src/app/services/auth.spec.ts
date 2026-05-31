import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { API_BASE_URL } from '../core/services/api-config';
import { Auth } from './auth';

describe('Auth', () => {
  let service: Auth;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    window.sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(Auth);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('authenticates admin credentials from the backend', () => {
    service.iniciarSesionAdmin('admin@example.com', 'example-admin-password').subscribe((usuario) => {
      expect(usuario.rol).toBe('ROLE_ADMIN');
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/auth/login`);
    expect(request.request.body).toEqual({ correo: 'admin@example.com', password: 'example-admin-password' });
    request.flush({
      token: 'admin-token',
      correo: 'admin@example.com',
      nombre: 'Administrador Blazing',
      rol: 'ROLE_ADMIN',
    });

    expect(service.estaAutenticadoComoAdmin()).toBe(true);
    expect(service.nombreSesion()).toBe('Administrador Blazing');
  });

  it('rejects a non-admin account from the admin login', () => {
    service.iniciarSesionAdmin('cliente@example.com', 'example-client-password').subscribe({
      error: (error: Error) => expect(error.message).toContain('administrador'),
    });

    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'cliente@example.com',
      nombre: 'Cliente Prueba',
      rol: 'ROLE_CLIENTE',
    });

    expect(service.estaAutenticadoComoAdmin()).toBe(false);
  });

  it('authenticates a client session from the backend', () => {
    service.iniciarSesionCliente('cliente@example.com', 'example-client-password').subscribe((usuario) => {
      expect(usuario.rol).toBe('ROLE_CLIENTE');
    });

    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'cliente@example.com',
      nombre: 'Cliente Prueba',
      rol: 'ROLE_CLIENTE',
    });

    expect(service.clienteAutenticado()).toBe(true);
    expect(service.nombreSesion()).toBe('Cliente Prueba');
  });
});
