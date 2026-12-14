import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { API_BASE_URL } from '../core/services/api-config';
import { ProductoService } from './producto';

describe('ProductoService', () => {
  let service: ProductoService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ProductoService);
    httpTesting = TestBed.inject(HttpTestingController);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/impuesto`).flush({ tasaImpuesto: 13 });
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns products with sellable items grouped by size and color', async () => {
    const productosPromise = firstValueFrom(service.obtenerProductos());

    httpTesting.expectOne(`${API_BASE_URL}/productos`).flush({
      content: [backendProducto()],
    });

    const productos = await productosPromise;

    expect(productos.length).toBeGreaterThan(0);
    expect(productos[0].items.length).toBeGreaterThan(0);
    expect(productos[0].items[0].talla.nombre).toBeTruthy();
    expect(productos[0].items[0].color.nombre).toBeTruthy();
    expect(productos[0].items[0].stock).toBeGreaterThanOrEqual(0);
    expect(productos[0].items[0].precio).toBeGreaterThan(0);
  });

  it('filters products by category and item price', async () => {
    const productosPromise = firstValueFrom(service.buscarProductos('', 'Sneakers', 95000));

    httpTesting.expectOne(`${API_BASE_URL}/productos/buscar`).flush([
      backendProducto(),
      backendProducto({
        idProducto: 2,
        nombre: 'Vintage Graphic Tee',
        categorias: [{ idCategoria: 2, nombre: 'Camisetas', descripcion: '', activo: true }],
        items: [{ ...backendProducto().items[0], idProductoItem: 201, precioVenta: 18000 }],
      }),
    ]);

    const productos = await productosPromise;

    expect(productos.length).toBeGreaterThan(0);
    expect(productos.every(producto => producto.categoria.nombre === 'Sneakers')).toBe(true);
    expect(productos.every(producto => producto.items.some(item => item.precio <= 95000))).toBe(true);
  });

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
