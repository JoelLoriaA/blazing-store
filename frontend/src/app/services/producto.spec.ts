import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { ProductoService } from './producto';

describe('ProductoService', () => {
  let service: ProductoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns products with sellable items grouped by size and color', async () => {
    const productos = await firstValueFrom(service.obtenerProductos());

    expect(productos.length).toBeGreaterThan(0);
    expect(productos[0].items.length).toBeGreaterThan(0);
    expect(productos[0].items[0].talla.nombre).toBeTruthy();
    expect(productos[0].items[0].color.nombre).toBeTruthy();
    expect(productos[0].items[0].stock).toBeGreaterThanOrEqual(0);
    expect(productos[0].items[0].precio).toBeGreaterThan(0);
  });

  it('filters products by category and item price', async () => {
    const productos = await firstValueFrom(service.buscarProductos('', 'Sneakers', 95000));

    expect(productos.length).toBeGreaterThan(0);
    expect(productos.every(producto => producto.categoria.nombre === 'Sneakers')).toBe(true);
    expect(productos.every(producto => producto.items.some(item => item.precio <= 95000))).toBe(true);
  });
});
