import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Auth } from '../../services/auth';
import { Registro } from './registro';

@Component({
  template: '',
})
class DummyCatalogo {}

describe('Registro', () => {
  let component: Registro;
  let fixture: ComponentFixture<Registro>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    window.sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Registro, DummyCatalogo],
      providers: [
        provideRouter([{ path: 'catalogo', component: DummyCatalogo }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Registro);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the create account form', () => {
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Crear cuenta');
    expect(host.querySelector('[data-testid="registro-nombre"]')).toBeTruthy();
    expect(host.querySelector('[data-testid="registro-correo"]')).toBeTruthy();
    expect(host.querySelector('[data-testid="registro-cedula"]')).toBeTruthy();
    expect(host.querySelector('[data-testid="registro-telefono"]')).toBeTruthy();
    expect(host.querySelector('[data-testid="registro-password"]')).toBeTruthy();
  });

  it('creates a client session through the backend', async () => {
    fixture.detectChanges();

    setInputValue('registro-nombre', 'emanuel');
    setInputValue('registro-correo', 'usuario@example.com');
    setInputValue('registro-cedula', '112345678');
    setInputValue('registro-telefono', '88887777');
    setInputValue('registro-password', '123');
    setInputValue('registro-confirmar', '123');

    const button = fixture.nativeElement.querySelector('[data-testid="registro-submit"]') as HTMLButtonElement;
    button.click();

    httpTesting.expectOne(`${API_BASE_URL}/auth/registro`).flush({
      idCliente: 3,
      mensaje: 'Cliente registrado exitosamente',
    });
    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'usuario@example.com',
      nombre: 'emanuel',
      rol: 'ROLE_CLIENTE',
    });

    fixture.detectChanges();
    await fixture.whenStable();

    const auth = TestBed.inject(Auth);

    expect(auth.clienteAutenticado()).toBe(true);
    expect(auth.nombreSesion()).toBe('emanuel');
  });

  function setInputValue(testId: string, value: string): void {
    const input = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`) as HTMLInputElement;

    input.value = value;
    input.dispatchEvent(new Event('input'));
  }
});
