import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { API_BASE_URL } from '../../core/services/api-config';
import { Auth } from '../../services/auth';
import { ProductoDetalle } from './producto-detalle';

describe('ProductoDetalle', () => {
  async function setup(id: string): Promise<ComponentFixture<ProductoDetalle>> {
    TestBed.resetTestingModule();
    window.sessionStorage.clear();

    await TestBed.configureTestingModule({
      imports: [ProductoDetalle],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id })),
            snapshot: {
              data: {},
            },
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProductoDetalle);
    fixture.detectChanges();

    const httpTesting = TestBed.inject(HttpTestingController);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/impuesto`).flush({ tasaImpuesto: 0 });
    const request = httpTesting.expectOne(`${API_BASE_URL}/productos/${id}`);

    if (id === '999') {
      request.flush({ error: 'Producto no encontrado' }, { status: 404, statusText: 'Not Found' });
    } else {
      request.flush(backendDetalle());
    }

    await fixture.whenStable();
    fixture.detectChanges();

    return fixture;
  }

  it('renders product detail from the route id', async () => {
    const fixture = await setup('1');
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Dunk Low Panda');
    expect(host.textContent).toContain('Blazing Select');
    expect(host.textContent).toContain('Sneakers');
    expect(host.textContent).toContain('Sneaker clasico');
    expect(host.querySelectorAll('[data-testid="producto-imagen"]').length).toBe(1);
  });

  it('resolves the selected variant by size and color', async () => {
    const fixture = await setup('1');

    selectValue(fixture, 'talla', 'US 8');
    selectValue(fixture, 'color', 'Blanco/Negro');
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('₡89');
    expect(host.textContent).toContain('2 disponibles');
    expect(host.querySelector<HTMLButtonElement>('[data-testid="agregar-carrito"]')?.disabled).toBe(false);
  });

  it('disables add to cart before selecting a variant', async () => {
    const fixture = await setup('1');
    const button = fixture.nativeElement.querySelector('[data-testid="agregar-carrito"]') as HTMLButtonElement;

    expect(button.disabled).toBe(true);
  });

  it('adds the selected product item through the backend cart', async () => {
    const fixture = await setup('1');
    const httpTesting = TestBed.inject(HttpTestingController);

    TestBed.inject(Auth).iniciarSesionCliente('cliente@example.com', 'example-client-password').subscribe();
    httpTesting.expectOne(`${API_BASE_URL}/auth/login`).flush({
      token: 'client-token',
      correo: 'cliente@example.com',
      nombre: 'Cliente Prueba',
      rol: 'ROLE_CLIENTE',
    });

    selectValue(fixture, 'talla', 'US 8');
    selectValue(fixture, 'color', 'Blanco/Negro');
    fixture.detectChanges();
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('[data-testid="agregar-carrito"]') as HTMLButtonElement;
    button.click();

    const agregarRequest = httpTesting.expectOne(`${API_BASE_URL}/carrito/agregar`);
    expect(agregarRequest.request.method).toBe('POST');
    expect(agregarRequest.request.body).toEqual({ idProductoItem: 101, cantidad: 1 });
    agregarRequest.flush({ idCarritoDetalle: 1 });

    // agregarItem uses switchMap → triggers GET /carrito after POST
    const carritoRequest = httpTesting.expectOne(`${API_BASE_URL}/carrito`);
    expect(carritoRequest.request.method).toBe('GET');
    carritoRequest.flush({ carrito: null, detalles: [] });

    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('BLZ-DLP-BN-US8 agregado al carrito');
    httpTesting.verify();
  });

  it('shows a login dialog before adding to cart without a client session', async () => {
    const fixture = await setup('1');

    selectValue(fixture, 'talla', 'US 8');
    selectValue(fixture, 'color', 'Blanco/Negro');
    fixture.detectChanges();
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('[data-testid="agregar-carrito"]') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Inicia sesion');
    expect(host.textContent).toContain('Crear cuenta nueva');
  });

  it('shows a friendly message when the product does not exist', async () => {
    const fixture = await setup('999');
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Producto no encontrado');
    expect(host.querySelector<HTMLAnchorElement>('a[href="/catalogo"]')?.textContent).toContain('Volver al catalogo');
  });

  function selectValue(
    fixture: ComponentFixture<ProductoDetalle>,
    testId: string,
    value: string
  ): void {
    const select = fixture.nativeElement.querySelector(`[data-testid="selector-${testId}"]`) as HTMLSelectElement;

    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  function backendDetalle(): any {
    return {
      producto: {
        idProducto: 1,
        nombre: 'Dunk Low Panda',
        descripcion: 'Sneaker clasico',
        aplicaImpuesto: true,
        activo: true,
        marca: { idMarca: 1, nombre: 'Blazing Select', descripcion: '', activo: true },
        categorias: [{ idCategoria: 1, nombre: 'Sneakers', descripcion: '', activo: true }],
      },
      imagenes: [],
      items: [{
        idProductoItem: 101,
        sku: 'BLZ-DLP-BN-US8',
        talla: { idTalla: 1, nombre: 'US 8', descripcion: '', activo: true },
        color: { idColor: 1, nombre: 'Blanco/Negro', codigoHex: '#000000', activo: true },
        precioVenta: 89000,
        stock: 2,
        activo: true,
      }],
    };
  }
});
