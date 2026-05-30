import { TestBed } from '@angular/core/testing';

import { Auth } from './auth';

describe('Auth', () => {
  let service: Auth;

  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(Auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('authenticates the temporary admin credentials', () => {
    expect(service.iniciarSesionAdmin('admin', '123', false)).toBe(true);
    expect(service.estaAutenticadoComoAdmin()).toBe(true);
  });

  it('rejects invalid temporary admin credentials', () => {
    expect(service.iniciarSesionAdmin('admin', 'incorrecta', false)).toBe(false);
    expect(service.estaAutenticadoComoAdmin()).toBe(false);
  });
});
