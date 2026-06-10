import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../../core/services/api-config';
import { AdminProductos } from './admin-productos';

describe('AdminProductos', () => {
  let component: AdminProductos;
  let fixture: ComponentFixture<AdminProductos>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProductos],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminProductos);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    flushInitialRequests();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the administrative product maintenance screen', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Productos');
    expect(host.textContent).toContain('Buscador con tres criterios');
    expect(host.textContent).toContain('Zapatillas Blazing Max');
    expect(host.textContent).toContain('SKU registrados');
  });

  it('shows a visible success message when a product is deleted', async () => {
    const deleteButton = fixture.nativeElement.querySelector('.ghost-action.danger') as HTMLButtonElement;

    deleteButton.click();
    httpTesting.expectOne(`${API_BASE_URL}/admin/productos/1`).flush({ mensaje: 'Producto eliminado' });
    httpTesting.expectOne(`${API_BASE_URL}/productos/buscar`).flush([]);
    fixture.detectChanges();
    await fixture.whenStable();

    const message = fixture.nativeElement.querySelector('.admin-message--success') as HTMLElement;
    expect(message.textContent).toContain('Producto eliminado exitosamente.');
  });

  it('keeps a newly created product selected so image and SKU actions are enabled', async () => {
    setInputValue('.admin-editor input[formControlName="nombre"]', 'Chaqueta Runner');
    setInputValue('.admin-editor textarea[formControlName="descripcion"]', 'Chaqueta liviana');
    setInputValue('.admin-editor input[formControlName="temporada"]', 'Invierno');
    setInputValue('.admin-editor input[formControlName="precioBase"]', '35000');
    setSelectValue('.admin-editor select[formControlName="idMarca"]', 1);
    setSelectValue('.admin-editor select[formControlName="idCategoria"]', 1);
    setSelectValue('.admin-editor select[formControlName="idCondicion"]', 1);
    setSelectValue('.admin-editor select[formControlName="idGenero"]', 1);

    const saveButton = fixture.nativeElement.querySelector('.admin-editor .admin-button') as HTMLButtonElement;
    saveButton.click();

    httpTesting.expectOne(`${API_BASE_URL}/admin/productos`).flush({ idProducto: 2 });
    httpTesting.expectOne(`${API_BASE_URL}/productos/buscar`).flush([
      productoFixture({ idProducto: 2, nombre: 'Chaqueta Runner', items: [] }),
    ]);
    fixture.detectChanges();
    await fixture.whenStable();

    const imageButton = buttonByText('Agregar imagen');
    const skuButton = buttonByText('Guardar SKU');
    expect(imageButton.disabled).toBe(false);
    expect(skuButton.disabled).toBe(false);
  });

  it('renders a client preview link for each product', () => {
    const previewLink = fixture.nativeElement.querySelector('a[href="/producto/1"]') as HTMLAnchorElement;

    expect(previewLink).toBeTruthy();
    expect(previewLink.textContent).toContain('Ver como cliente');
  });

  it('generates an SKU from the selected product, size and color', async () => {
    const editButton = buttonByText('Editar');
    editButton.click();
    fixture.detectChanges();

    setSelectValue('.admin-subpanel select[formControlName="idTalla"]', 1);
    setSelectValue('.admin-subpanel select[formControlName="idColor"]', 1);

    const generateButton = buttonByText('Generar SKU');
    generateButton.click();
    fixture.detectChanges();

    const skuInput = fixture.nativeElement.querySelector('.admin-subpanel input[formControlName="sku"]') as HTMLInputElement;
    expect(skuInput.value).toBe('ZAP-BLA-US-9-NEGRO');
  });

  function flushInitialRequests(): void {
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/categorias`).flush([
      { idCategoria: 1, nombre: 'Calzado', descripcion: '', activo: true },
    ]);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/marcas`).flush([
      { idMarca: 1, nombre: 'Blazing Sport', descripcion: '', activo: true },
    ]);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/tallas`).flush([
      { idTalla: 1, nombre: 'US 9', descripcion: '', activo: true },
    ]);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/colores`).flush([
      { idColor: 1, nombre: 'Negro', codigoHex: '#000000', activo: true },
    ]);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/generos`).flush([
      { idGenero: 1, nombre: 'Unisex' },
    ]);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/condiciones`).flush([
      { idCondicion: 1, nombre: 'Nuevo' },
    ]);
    httpTesting.expectOne(`${API_BASE_URL}/productos/buscar`).flush([
      {
        ...productoFixture(),
      },
    ]);
  }

  function productoFixture(overrides: Partial<any> = {}): any {
    return {
      idProducto: 1,
      nombre: 'Zapatillas Blazing Max',
      descripcion: 'Zapatilla de alto rendimiento',
      temporada: 'Verano',
      precioBase: 42000,
      aplicaImpuesto: true,
      activo: true,
      marca: { idMarca: 1, nombre: 'Blazing Sport', descripcion: '', activo: true },
      categorias: [{ idCategoria: 1, nombre: 'Calzado', descripcion: '', activo: true }],
      imagenes: [{ idImagen: 1, urlImagen: 'https://placehold.co/120', principal: true }],
      items: [{
        idProductoItem: 1,
        sku: 'BLZ-MAX-US9-NGR',
        stock: 8,
        precioVenta: 48999,
        costoCompra: 28000,
        activo: true,
        autenticado: true,
        talla: { idTalla: 1, nombre: 'US 9' },
        color: { idColor: 1, nombre: 'Negro' },
        estadoProductoItem: { idEstadoProductoItem: 1, nombre: 'Disponible' },
      }],
      ...overrides,
    };
  }

  function setInputValue(selector: string, value: string): void {
    const input = fixture.nativeElement.querySelector(selector) as HTMLInputElement;

    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function setSelectValue(selector: string, value: number): void {
    const select = fixture.nativeElement.querySelector(selector) as HTMLSelectElement;

    select.value = `${value}: ${value}`;
    select.dispatchEvent(new Event('change'));
  }

  function buttonByText(text: string): HTMLButtonElement {
    const buttons = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const button = buttons.find((item) => item.textContent?.includes(text));

    expect(button).toBeTruthy();
    return button as HTMLButtonElement;
  }
});
