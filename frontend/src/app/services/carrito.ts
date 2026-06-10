import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, map, switchMap, tap } from 'rxjs';

import { CarritoItem } from '../core/models/carrito-item.model';
import { Color } from '../core/models/color.model';
import { Direccion } from '../core/models/direccion.model';
import { Orden } from '../core/models/orden.model';
import { ProductoItem } from '../core/models/producto-item.model';
import { Talla } from '../core/models/talla.model';
import { apiUrl } from '../core/services/api-config';
import { API_ENDPOINTS } from '../core/services/api-endpoints';

type BackendCarrito = any;

export interface CarritoResumen {
  items: CarritoItem[];
  direcciones: Direccion[];
  subtotal: number;
  impuesto: number;
  costoEnvio: number;
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private readonly http = inject(HttpClient);
  private readonly carritoSignal = signal<CarritoResumen>(this.carritoVacio());

  readonly carrito = this.carritoSignal.asReadonly();

  obtenerCarrito(): Observable<CarritoResumen> {
    return this.http.get<BackendCarrito>(
      apiUrl(API_ENDPOINTS.carrito.obtener)
    ).pipe(
      map((respuesta) => this.mapearCarrito(respuesta)),
      tap((carrito) => this.carritoSignal.set(carrito))
    );
  }

  obtenerItems(): CarritoItem[] {
    return this.carritoSignal().items.map(item => ({ ...item }));
  }

  agregarItem(idProductoItem: number, cantidad: number): Observable<CarritoResumen> {
    return this.http.post<BackendCarrito>(
      apiUrl(API_ENDPOINTS.carrito.agregar),
      { idProductoItem, cantidad }
    ).pipe(
      map((respuesta) => this.mapearCarrito(respuesta)),
      tap((carrito) => this.carritoSignal.set(carrito))
    );
  }

  actualizarCantidad(idCarritoItem: number, cantidad: number): Observable<CarritoResumen> {
    return this.http.put<BackendCarrito>(
      apiUrl(API_ENDPOINTS.carrito.actualizar(idCarritoItem)),
      { cantidad }
    ).pipe(
      switchMap(() => this.obtenerCarrito()),
      tap((carrito) => this.carritoSignal.set(carrito))
    );
  }

  eliminarItem(idCarritoItem: number): Observable<CarritoResumen> {
    return this.http.delete<BackendCarrito>(
      apiUrl(API_ENDPOINTS.carrito.eliminar(idCarritoItem))
    ).pipe(
      switchMap(() => this.obtenerCarrito()),
      tap((carrito) => this.carritoSignal.set(carrito))
    );
  }

  checkout(idDireccion: number): Observable<Partial<Orden>> {
    return this.http.post<Partial<Orden>>(
      apiUrl(API_ENDPOINTS.ordenes.checkout),
      { idDireccion }
    );
  }

  limpiarCarrito(): void {
    this.carritoSignal.set(this.carritoVacio());
  }

  calcularSubtotal(): number {
    return this.carritoSignal().subtotal;
  }

  calcularImpuesto(): number {
    return this.carritoSignal().impuesto;
  }

  calcularTotal(): number {
    return this.carritoSignal().total;
  }

  private mapearCarrito(respuesta: BackendCarrito): CarritoResumen {
    const itemsBackend = this.obtenerItemsBackend(respuesta);
    const items = itemsBackend.map((item: BackendCarrito) => this.mapearItem(item));
    const subtotalCalculado = items.reduce((total, item) => total + item.subtotal, 0);
    const subtotal = Number(respuesta?.subtotal ?? subtotalCalculado);
    const impuesto = Number(respuesta?.impuesto ?? respuesta?.impuestoTotal ?? 0);
    const costoEnvio = Number(respuesta?.costoEnvio ?? respuesta?.envio ?? 0);
    const total = Number(respuesta?.total ?? subtotal + impuesto + costoEnvio);

    return {
      items,
      direcciones: this.mapearDirecciones(respuesta?.carrito?.cliente?.direcciones),
      subtotal,
      impuesto,
      costoEnvio,
      total,
    };
  }

  private obtenerItemsBackend(respuesta: BackendCarrito): BackendCarrito[] {
    if (Array.isArray(respuesta)) {
      return respuesta;
    }

    if (Array.isArray(respuesta?.items)) {
      return respuesta.items;
    }

    if (Array.isArray(respuesta?.lineas)) {
      return respuesta.lineas;
    }

    if (Array.isArray(respuesta?.detalles)) {
      return respuesta.detalles;
    }

    return [];
  }

  private mapearItem(item: BackendCarrito): CarritoItem {
    const productoItem = item.productoItem ?? item.item ?? item.producto ?? {};
    const cantidad = Number(item.cantidad ?? 0);
    const precio = this.obtenerPrecioProductoItem(productoItem);

    return {
      idCarritoItem: Number(item.idCarritoDetalle ?? item.idCarritoItem ?? item.idItemCarrito ?? item.id),
      productoItem: this.mapearProductoItem(productoItem),
      cantidad,
      subtotal: Number(item.subtotal ?? precio * cantidad),
      nombreProducto: String(item.nombreProducto ?? productoItem.nombreProducto ?? productoItem.producto?.nombre ?? ''),
      imagenUrl: String(item.imagenUrl ?? productoItem.imagenUrl ?? productoItem.producto?.imagenUrl ?? ''),
    };
  }

  private mapearDirecciones(direcciones?: BackendCarrito[]): Direccion[] {
    if (!Array.isArray(direcciones)) {
      return [];
    }

    return direcciones.map((direccion) => ({
      idDireccion: Number(direccion.idDireccion),
      provincia: String(direccion.provincia ?? ''),
      canton: String(direccion.canton ?? ''),
      distrito: String(direccion.distrito ?? ''),
      detalle: String(direccion.detalle ?? ''),
      codigoPostal: direccion.codigoPostal ? String(direccion.codigoPostal) : undefined,
      principal: Boolean(direccion.principal ?? false),
    }));
  }

  private mapearProductoItem(item: BackendCarrito): ProductoItem {
    return {
      idProductoItem: Number(item.idProductoItem ?? item.id ?? 0),
      sku: String(item.sku ?? item.codigo ?? ''),
      talla: this.mapearTalla(item.talla),
      color: this.mapearColor(item.color),
      precio: this.obtenerPrecioProductoItem(item),
      stock: Number(item.stock ?? item.disponible ?? 0),
      activo: Boolean(item.activo ?? true),
    };
  }

  private obtenerPrecioProductoItem(item: BackendCarrito): number {
    return Number(item.precioVenta ?? item.precio ?? item.precioUnitario ?? 0);
  }

  private mapearTalla(talla?: BackendCarrito): Talla {
    return {
      idTalla: Number(talla?.idTalla ?? 0),
      nombre: String(talla?.nombre ?? 'Unica'),
      descripcion: String(talla?.descripcion ?? ''),
      activo: Boolean(talla?.activo ?? true),
    };
  }

  private mapearColor(color?: BackendCarrito): Color {
    return {
      idColor: Number(color?.idColor ?? 0),
      nombre: String(color?.nombre ?? 'Sin color'),
      codigoHex: String(color?.codigoHex ?? ''),
      activo: Boolean(color?.activo ?? true),
    };
  }

  private carritoVacio(): CarritoResumen {
    return {
      items: [],
      direcciones: [],
      subtotal: 0,
      impuesto: 0,
      costoEnvio: 0,
      total: 0,
    };
  }
}

export { CarritoService as Carrito };
