import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_PRODUCTOS } from '../../core/mocks/productos.mock';
import { CarritoService } from '../../services/carrito';
import { Carrito } from './carrito';

describe('Carrito', () => {
  let component: Carrito;
  let fixture: ComponentFixture<Carrito>;
  let carritoService: CarritoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carrito],
      providers: [provideRouter([])],
    }).compileComponents();

    carritoService = TestBed.inject(CarritoService);
    carritoService.limpiarCarrito();
    fixture = TestBed.createComponent(Carrito);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the empty cart state', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Tu carrito esta vacio');
    expect(host.querySelector<HTMLAnchorElement>('a[href="/catalogo"]')?.textContent).toContain('Ver catalogo');
  });

  it('renders cart lines and totals from CarritoService', async () => {
    carritoService.agregarItem(MOCK_PRODUCTOS[0].items[0], 2);
    fixture = TestBed.createComponent(Carrito);
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('BLZ-DLP-BN-US8');
    expect(host.textContent).toContain('Talla US 8');
    expect(host.textContent).toContain('Stock 2');
    expect(host.textContent).toContain('Impuesto 13%');
    expect(host.textContent).toContain('Total');
  });
});
