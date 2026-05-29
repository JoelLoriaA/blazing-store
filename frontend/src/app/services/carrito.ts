import { Injectable, signal } from '@angular/core';

import { CarritoItem } from '../core/models/carrito-item.model';
import { ProductoItem } from '../core/models/producto-item.model';

const IMPUESTO_PORCENTAJE = 0.13;

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private readonly items = signal<CarritoItem[]>([]);

  obtenerItems(): CarritoItem[] {
    return this.items().map(item => ({ ...item }));
  }

  agregarItem(productoItem: ProductoItem, cantidad: number): void {
    if (cantidad <= 0 || productoItem.stock <= 0) {
      return;
    }

    this.items.update(items => {
      const itemExistente = items.find(item =>
        item.productoItem.idProductoItem === productoItem.idProductoItem
      );

      if (!itemExistente) {
        const cantidadValidada = Math.min(cantidad, productoItem.stock);

        return [
          ...items,
          this.crearCarritoItem(productoItem, cantidadValidada),
        ];
      }

      return items.map(item => {
        if (item.productoItem.idProductoItem !== productoItem.idProductoItem) {
          return item;
        }

        const cantidadValidada = Math.min(item.cantidad + cantidad, productoItem.stock);

        return this.crearCarritoItem(productoItem, cantidadValidada);
      });
    });
  }

  actualizarCantidad(idProductoItem: number, cantidad: number): void {
    if (cantidad <= 0) {
      this.eliminarItem(idProductoItem);
      return;
    }

    this.items.update(items =>
      items.map(item => {
        if (item.productoItem.idProductoItem !== idProductoItem) {
          return item;
        }

        const cantidadValidada = Math.min(cantidad, item.productoItem.stock);

        return this.crearCarritoItem(item.productoItem, cantidadValidada);
      })
    );
  }

  eliminarItem(idProductoItem: number): void {
    this.items.update(items =>
      items.filter(item => item.productoItem.idProductoItem !== idProductoItem)
    );
  }

  limpiarCarrito(): void {
    this.items.set([]);
  }

  calcularSubtotal(): number {
    return this.items().reduce((total, item) => total + item.subtotal, 0);
  }

  calcularImpuesto(): number {
    return Math.round(this.calcularSubtotal() * IMPUESTO_PORCENTAJE);
  }

  calcularTotal(): number {
    return this.calcularSubtotal() + this.calcularImpuesto();
  }

  private crearCarritoItem(productoItem: ProductoItem, cantidad: number): CarritoItem {
    return {
      idCarritoItem: productoItem.idProductoItem,
      productoItem,
      cantidad,
      subtotal: productoItem.precio * cantidad,
    };
  }
}

export { CarritoService as Carrito };
