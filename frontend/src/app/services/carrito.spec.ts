import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { API_BASE_URL } from '../core/services/api-config';
import { CarritoService } from './carrito';

describe('CarritoService', () => {
  let service: CarritoService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(CarritoService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('loads the cart from the backend', () => {
    service.obtenerCarrito().subscribe((carrito) => {
      expect(carrito.items.length).toBe(1);
      expect(carrito.items[0].idCarritoItem).toBe(501);
      expect(carrito.direcciones[0].idDireccion).toBe(7);
      expect(carrito.total).toBe(100570);
    });

    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito());
  });

  it('adds a product item through the backend cart endpoint', () => {
    service.agregarItem(101, 2).subscribe((carrito) => {
      expect(carrito.items[0].cantidad).toBe(2);
    });

    const postRequest = httpTesting.expectOne(`${API_BASE_URL}/carrito/agregar`);
    expect(postRequest.request.method).toBe('POST');
    expect(postRequest.request.body).toEqual({ idProductoItem: 101, cantidad: 2 });
    postRequest.flush({ idCarritoDetalle: 1 });

    // agregarItem uses switchMap → GET /carrito is triggered after the POST
    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito({ cantidad: 2 }));
  });

  it('updates a cart item quantity through the backend', () => {
    service.actualizarCantidad(501, 3).subscribe((carrito) => {
      expect(carrito.items[0].cantidad).toBe(3);
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/carrito/items/501`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ cantidad: 3 });
    request.flush({ mensaje: 'Cantidad actualizada' });

    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito({ cantidad: 3 }));
  });

  it('deletes a cart item through the backend', () => {
    service.eliminarItem(501).subscribe((carrito) => {
      expect(carrito.items.length).toBe(0);
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/carrito/items/501`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ mensaje: 'Item eliminado del carrito' });

    httpTesting.expectOne(`${API_BASE_URL}/carrito`).flush(backendCarrito({ empty: true }));
  });

  it('submits checkout with the selected address id', () => {
    service.checkout(7).subscribe((orden) => {
      expect(orden.idOrden).toBe(9001);
      expect(orden.total).toBe(100570);
    });

    const request = httpTesting.expectOne(`${API_BASE_URL}/checkout`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ idDireccion: 7 });
    request.flush({
      idOrden: 9001,
      total: 100570,
      estado: 'Pagada',
      fechaCreacion: '2026-06-10T00:00:00',
    });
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
