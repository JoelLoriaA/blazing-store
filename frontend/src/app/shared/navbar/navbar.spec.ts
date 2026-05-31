import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { MOCK_PRODUCTOS } from '../../core/mocks/productos.mock';
import { Auth } from '../../services/auth';
import { CarritoService } from '../../services/carrito';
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

  it('clears the session cart when closing a client session', async () => {
    const auth = TestBed.inject(Auth);
    const carritoService = TestBed.inject(CarritoService);

    auth.iniciarSesionCliente('cliente@example.com', 'example-client-password').subscribe();
    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'cliente@example.com',
      nombre: 'Cliente Prueba',
      rol: 'ROLE_CLIENTE',
    });
    carritoService.agregarItem(MOCK_PRODUCTOS[0].items[0], 1);

    fixture.detectChanges();
    await fixture.whenStable();

    const logout = fixture.nativeElement.querySelector('button.nav-session') as HTMLButtonElement;
    logout.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(auth.clienteAutenticado()).toBe(false);
    expect(carritoService.obtenerItems().length).toBe(0);
  });
});
