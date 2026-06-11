import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Auth } from '../../services/auth';
import { Navbar } from './navbar';

@Component({
  template: '',
})
class DummyCatalogo {}

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    window.sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Navbar, DummyCatalogo],
      providers: [
        provideRouter([{ path: 'catalogo', component: DummyCatalogo }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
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

  it('renders the centered logo image instead of text brand', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;
    const logo = host.querySelector<HTMLImageElement>('.navbar-brand img');

    expect(logo?.getAttribute('src')).toBe('/images/home/logoblazing.png');
    expect(logo?.getAttribute('alt')).toBe('Blazing Store');
    expect(host.querySelector('.navbar-brand')?.textContent?.trim()).toBe('');
  });

  it('clears the client session when closing a client session', async () => {
    const auth = TestBed.inject(Auth);

    auth.iniciarSesionCliente('cliente@example.com', 'example-client-password').subscribe();
    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'cliente@example.com',
      nombre: 'Cliente Prueba',
      rol: 'ROLE_CLIENTE',
    });

    fixture.detectChanges();
    await fixture.whenStable();

    const logout = fixture.nativeElement.querySelector('button.nav-session') as HTMLButtonElement;
    logout.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(auth.clienteAutenticado()).toBe(false);
  });

  it('lets the customer switch the interface language', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;
    const englishButton = host.querySelector('[data-testid="lang-en"]') as HTMLButtonElement;

    expect(englishButton).toBeTruthy();

    englishButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(host.textContent).toContain('Catalog');
    expect(window.localStorage.getItem('blazing_language')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });
});
