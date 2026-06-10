import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Checkout } from './checkout';

describe('Checkout', () => {
  let component: Checkout;
  let fixture: ComponentFixture<Checkout>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkout],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Checkout);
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

  it('renders the backend cart summary before checkout', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    await fixture.whenStable();
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Checkout');
    expect(host.textContent).toContain('BLZ-DLP-BN-US8');
    expect(host.textContent).toContain('Total');
  });

  it('posts checkout with idDireccion only', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    await fixture.whenStable();
    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector('[data-testid="checkout-id-direccion"]') as HTMLSelectElement;
    expect(select.textContent).toContain('Avenida 2');

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));

    const request = httpTesting.expectOne(`${API_BASE_URL}/checkout`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ idDireccion: 7 });
    request.flush({
      idOrden: 9001,
      estado: 'Pagada',
      total: 100570,
      fechaCreacion: '2026-06-10T00:00:00',
    });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Orden #9001');
  });

  it('shows a clear message when the cart has no registered addresses', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito({ sinDirecciones: true }));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No hay direcciones registradas');
    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });

  function backendCarrito(overrides: Record<string, unknown> = {}): any {
    return {
      detalles: [{
        idCarritoDetalle: 501,
        cantidad: 1,
        subtotal: 89000,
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
          direcciones: overrides['sinDirecciones'] ? [] : [{
            idDireccion: 7,
            provincia: 'San Jose',
            canton: 'Central',
            distrito: 'Catedral',
            detalle: 'Avenida 2',
            principal: true,
          }],
        },
      },
      subtotal: 89000,
      impuesto: 11570,
      total: 100570,
    };
  }
});
