import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Login } from './login';

@Component({
  template: '',
})
class DummyAdmin {}

@Component({
  template: '',
})
class DummyCatalogo {}

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    window.sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Login, DummyAdmin, DummyCatalogo],
      providers: [provideRouter([
        { path: 'admin', component: DummyAdmin },
        { path: 'catalogo', component: DummyCatalogo },
      ]),
      provideHttpClient(),
      provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the separated client login form', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Iniciar sesion');
    expect(host.querySelector('[data-testid="login-usuario"]')).toBeTruthy();
    expect(host.querySelector('[data-testid="login-password"]')).toBeTruthy();
    expect(host.textContent).toContain('Cliente');
  });

  it('does not expose administrator credentials in the login markup', () => {
    const host: HTMLElement = fixture.nativeElement;
    const usuario = host.querySelector('[data-testid="login-usuario"]') as HTMLInputElement;
    const password = host.querySelector('[data-testid="login-password"]') as HTMLInputElement;

    expect(host.textContent).not.toContain('admin@example.com');
    expect(host.textContent).not.toContain('example-admin-password');
    expect(usuario.placeholder).not.toContain('admin@example.com');
    expect(password.placeholder).not.toContain('example-admin-password');
  });

  it('starts a client session with backend credentials', async () => {
    setInputValue('login-usuario', 'cliente@example.com');
    setInputValue('login-password', 'example-client-password');

    const button = fixture.nativeElement.querySelector('[data-testid="login-submit"]') as HTMLButtonElement;
    button.click();
    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'cliente@example.com',
      nombre: 'Cliente Prueba',
      rol: 'ROLE_CLIENTE',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Hola Cliente Prueba, bienvenido');
  });

  function setInputValue(testId: string, value: string): void {
    const input = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`) as HTMLInputElement;

    input.value = value;
    input.dispatchEvent(new Event('input'));
  }
});
