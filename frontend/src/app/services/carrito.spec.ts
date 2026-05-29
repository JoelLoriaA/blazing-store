import { TestBed } from '@angular/core/testing';

import { MOCK_PRODUCTOS } from '../core/mocks/productos.mock';
import { ProductoItem } from '../core/models/producto-item.model';
import { CarritoService } from './carrito';

describe('CarritoService', () => {
  let service: CarritoService;
  let item: ProductoItem;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarritoService);
    service.limpiarCarrito();
    item = MOCK_PRODUCTOS[0].items[0];
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('adds a product item as a cart line', () => {
    service.agregarItem(item, 1);

    const items = service.obtenerItems();

    expect(items.length).toBe(1);
    expect(items[0].productoItem.idProductoItem).toBe(item.idProductoItem);
    expect(items[0].cantidad).toBe(1);
    expect(items[0].subtotal).toBe(item.precio);
  });

  it('increases quantity without duplicating an existing product item', () => {
    service.agregarItem(item, 1);
    service.agregarItem(item, 1);

    const items = service.obtenerItems();

    expect(items.length).toBe(1);
    expect(items[0].cantidad).toBe(2);
  });

  it('does not allow adding more than available stock', () => {
    service.agregarItem(item, item.stock + 3);

    expect(service.obtenerItems()[0].cantidad).toBe(item.stock);
  });

  it('updates quantity within stock and removes when quantity is zero', () => {
    service.agregarItem(item, 1);
    service.actualizarCantidad(item.idProductoItem, 2);

    expect(service.obtenerItems()[0].cantidad).toBe(2);

    service.actualizarCantidad(item.idProductoItem, 0);

    expect(service.obtenerItems().length).toBe(0);
  });

  it('removes one product item line', () => {
    service.agregarItem(item, 1);

    service.eliminarItem(item.idProductoItem);

    expect(service.obtenerItems().length).toBe(0);
  });

  it('calculates subtotal, tax and total', () => {
    service.agregarItem(item, 2);

    expect(service.calcularSubtotal()).toBe(item.precio * 2);
    expect(service.calcularImpuesto()).toBe(Math.round(item.precio * 2 * 0.13));
    expect(service.calcularTotal()).toBe(service.calcularSubtotal() + service.calcularImpuesto());
  });
});
