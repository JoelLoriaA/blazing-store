import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let component: Catalogo;
  let fixture: ComponentFixture<Catalogo>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalogo],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Catalogo);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/impuesto`).flush({ tasaImpuesto: 13 });
    httpTesting.expectOne(`${API_BASE_URL}/productos`).flush({
      content: backendProductos(),
    });
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders backend products with product cards', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Catalogo Blazing');
    expect(host.querySelectorAll('app-product-card').length).toBe(3);
    expect(host.textContent).toContain('Dunk Low Panda');
  });

  it('filters products by category and item size', async () => {
    selectOption('categoria', 'Sneakers');
    selectOption('talla', 'US 8');
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelectorAll('app-product-card').length).toBe(1);
    expect(host.textContent).toContain('Dunk Low Panda');
    expect(host.textContent).not.toContain('Vintage Graphic Tee');
  });

  it('shows an empty state when filters have no matches', async () => {
    setInputValue('texto', 'producto inexistente');
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelectorAll('app-product-card').length).toBe(0);
    expect(host.textContent).toContain('No encontramos productos');
  });

  it('clears active filters', async () => {
    setInputValue('texto', 'producto inexistente');
    fixture.detectChanges();
    await fixture.whenStable();

    const clearButton = fixture.nativeElement.querySelector('[data-testid="limpiar-filtros"]') as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelector<HTMLInputElement>('[data-testid="filtro-texto"]')?.value).toBe('');
    expect(host.querySelectorAll('app-product-card').length).toBe(3);
  });

  function setInputValue(testId: string, value: string): void {
    const input = fixture.nativeElement.querySelector(`[data-testid="filtro-${testId}"]`) as HTMLInputElement;

    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function selectOption(testId: string, value: string): void {
    const select = fixture.nativeElement.querySelector(`[data-testid="filtro-${testId}"]`) as HTMLSelectElement;

    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  function backendProductos(): any[] {
    return [
      backendProducto(),
      backendProducto({
        idProducto: 2,
        nombre: 'Vintage Graphic Tee',
        descripcion: 'Camiseta vintage',
        marca: { idMarca: 2, nombre: 'Blazing Cotton', descripcion: '', activo: true },
        categorias: [{ idCategoria: 2, nombre: 'Camisetas', descripcion: '', activo: true }],
        items: [{
          idProductoItem: 201,
          sku: 'BLZ-TEE-M',
          talla: { idTalla: 2, nombre: 'M', descripcion: '', activo: true },
          color: { idColor: 2, nombre: 'Negro', codigoHex: '#000000', activo: true },
          precioVenta: 18000,
          stock: 5,
          activo: true,
        }],
      }),
      backendProducto({
        idProducto: 3,
        nombre: 'Runner Silver',
        descripcion: 'Runner metalizado',
        items: [{
          idProductoItem: 301,
          sku: 'BLZ-RUN-US9',
          talla: { idTalla: 3, nombre: 'US 9', descripcion: '', activo: true },
          color: { idColor: 3, nombre: 'Plateado', codigoHex: '#cccccc', activo: true },
          precioVenta: 99000,
          stock: 1,
          activo: true,
        }],
      }),
    ];
  }

  function backendProducto(overrides: Record<string, unknown> = {}): any {
    return {
      idProducto: 1,
      nombre: 'Dunk Low Panda',
      descripcion: 'Sneaker clasico',
      aplicaImpuesto: true,
      activo: true,
      marca: { idMarca: 1, nombre: 'Blazing Select', descripcion: '', activo: true },
      categorias: [{ idCategoria: 1, nombre: 'Sneakers', descripcion: '', activo: true }],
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
      ...overrides,
    };
  }
});
