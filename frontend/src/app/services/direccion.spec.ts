import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { API_BASE_URL } from '../core/services/api-config';
import { DireccionService } from './direccion';

describe('DireccionService', () => {
  let service: DireccionService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(DireccionService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('lists client addresses', () => {
    service.listarDirecciones().subscribe((direcciones) => {
      expect(direcciones[0].idDireccion).toBe(7);
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/direcciones`);
    expect(request.request.method).toBe('GET');
    request.flush([backendDireccion()]);
  });

  it('creates an address with the backend DTO', () => {
    const dto = direccionDto();

    service.agregarDireccion(dto).subscribe((direcciones) => {
      expect(direcciones[0].idDireccion).toBe(8);
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/direcciones`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(dto);
    request.flush({ mensaje: 'Direccion creada' });

    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([
      { ...backendDireccion(), idDireccion: 8 },
    ]);
  });

  it('edits an address with the backend DTO', () => {
    const dto = direccionDto({ detalle: 'Casa 22' });

    service.editarDireccion(7, dto).subscribe((direcciones) => {
      expect(direcciones[0].detalle).toBe('Casa 22');
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/direcciones/7`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(dto);
    request.flush({ mensaje: 'Direccion actualizada' });

    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([
      { ...backendDireccion(), detalle: 'Casa 22' },
    ]);
  });

  it('deletes an address', () => {
    service.eliminarDireccion(7).subscribe();

    const request = httpTesting.expectOne(`${API_BASE_URL}/direcciones/7`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ mensaje: 'Direccion eliminada' });

    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([]);
  });

  it('marks an address as principal', () => {
    service.marcarPrincipal(7).subscribe((direcciones) => {
      expect(direcciones[0].principal).toBe(true);
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/direcciones/7/principal`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toBeNull();
    request.flush({ mensaje: 'Direccion principal actualizada' });

    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([
      { ...backendDireccion(), principal: true },
    ]);
  });

  function direccionDto(overrides: Record<string, unknown> = {}) {
    return {
      provincia: 'San Jose',
      canton: 'Central',
      distrito: 'Catedral',
      detalle: 'Avenida 2',
      principal: true,
      ...overrides,
    };
  }

  function backendDireccion() {
    return {
      idDireccion: 7,
      provincia: 'San Jose',
      canton: 'Central',
      distrito: 'Catedral',
      detalle: 'Avenida 2',
      principal: true,
    };
  }
});
