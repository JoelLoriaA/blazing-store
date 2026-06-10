import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Carrito } from './carrito';

describe('Carrito', () => {
  let component: Carrito;
  let fixture: ComponentFixture<Carrito>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carrito],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Carrito);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush({ items: [] });

    expect(component).toBeTruthy();
  });

  it('shows the empty cart state from the backend', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush({ items: [] });
    await fixture.whenStable();
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Tu carrito esta vacio');
    expect(host.querySelector<HTMLAnchorElement>('a[href="/catalogo"]')?.textContent).toContain('Ver catalogo');
  });

  it('renders cart lines and totals from the backend', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    await fixture.whenStable();
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('BLZ-DLP-BN-US8');
    expect(host.textContent).toContain('Talla US 8');
    expect(host.textContent).toContain('Stock 4');
    expect(host.textContent).toContain('Impuesto');
    expect(host.textContent).toContain('Total');
  });

  it('updates quantity through the backend', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    await fixture.whenStable();
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('[aria-label="Aumentar cantidad"]') as HTMLButtonElement;
    button.click();

    const request = httpTesting.expectOne(`${API_BASE_URL}/carrito/items/501`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ cantidad: 2 });
    request.flush({ mensaje: 'Cantidad actualizada' });

    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito({ cantidad: 2 }));

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('2');
  });

  it('deletes an item through the backend', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    await fixture.whenStable();
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('[aria-label="Eliminar item"]') as HTMLButtonElement;
    button.click();

    const request = httpTesting.expectOne(`${API_BASE_URL}/carrito/items/501`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ mensaje: 'Item eliminado del carrito' });

    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito({ empty: true }));

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Tu carrito esta vacio');
  });

  function backendCarrito(overrides: Record<string, unknown> = {}): any {
    const cantidad = Number(overrides['cantidad'] ?? 1);

    return {
      detalles: overrides['empty'] ? [] : [{
        idCarritoDetalle: 501,
        cantidad,
        subtotal: 89000 * cantidad,
        precioUnitario: 89000,
        productoItem: {
          idProductoItem: 101,
          sku: 'BLZ-DLP-BN-US8',
          talla: { idTalla: 1, nombre: 'US 8', descripcion: '', activo: true },
          color: { idColor: 1, nombre: 'Blanco/Negro', codigoHex: '#000000', activo: true },
          precioVenta: 89000,
          stock: 4,
          activo: true,
        },
      }],
      carrito: {
        cliente: {
          direcciones: [{
            idDireccion: 7,
            provincia: 'San Jose',
            canton: 'Central',
            distrito: 'Catedral',
            detalle: 'Avenida 2',
            principal: true,
          }],
        },
      },
      subtotal: 89000 * cantidad,
      impuesto: 11570 * cantidad,
      total: 100570 * cantidad,
    };
  }
});
