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
    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([]);

    expect(component).toBeTruthy();
  });

  it('renders the backend cart summary before checkout', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([backendDireccion()]);
    await fixture.whenStable();
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Checkout');
    expect(host.textContent).toContain('BLZ-DLP-BN-US8');
    expect(host.textContent).toContain('Total');
  });

  it('posts checkout with idDireccion only', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([backendDireccion()]);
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
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([]);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('No hay direcciones registradas');
    expect(fixture.nativeElement.querySelector('[data-testid="direccion-provincia"]')).not.toBeNull();
  });

  it('creates an address from checkout and selects it for checkout', async () => {
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([]);
    await fixture.whenStable();
    fixture.detectChanges();

    setInput('direccion-provincia', 'San Jose');
    setInput('direccion-canton', 'Central');
    setInput('direccion-distrito', 'Catedral');
    setInput('direccion-detalle', 'Avenida 2');

    const crearForm = fixture.nativeElement.querySelector('[data-testid="direccion-form"]') as HTMLFormElement;
    crearForm.dispatchEvent(new Event('submit'));

    const createRequest = httpTesting.expectOne(`${API_BASE_URL}/direcciones`);
    expect(createRequest.request.method).toBe('POST');
    expect(createRequest.request.body).toEqual({
      provincia: 'San Jose',
      canton: 'Central',
      distrito: 'Catedral',
      detalle: 'Avenida 2',
      principal: true,
    });
    createRequest.flush(backendDireccion());

    httpTesting.expectOne(`${API_BASE_URL}/direcciones`).flush([backendDireccion()]);
    await fixture.whenStable();
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('[data-testid="checkout-form"]') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));

    const checkoutRequest = httpTesting.expectOne(`${API_BASE_URL}/checkout`);
    expect(checkoutRequest.request.body).toEqual({ idDireccion: 7 });
    checkoutRequest.flush({
      idOrden: 9001,
      estado: 'Pagada',
      total: 100570,
      fechaCreacion: '2026-06-10T00:00:00',
    });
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
      subtotal: 89000,
      impuesto: 11570,
      total: 100570,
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

  function setInput(testId: string, value: string): void {
    const input = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }
});
