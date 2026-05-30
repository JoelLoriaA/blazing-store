import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CarritoItem } from '../../core/models/carrito-item.model';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Carrito {
  private readonly carritoService = inject(CarritoService);

  protected readonly items = signal<CarritoItem[]>(this.carritoService.obtenerItems());

  protected readonly hayItems = computed(() => this.items().length > 0);

  protected readonly subtotal = computed(() =>
    this.items().reduce((total, item) => total + item.subtotal, 0)
  );

  protected readonly impuesto = computed(() => Math.round(this.subtotal() * 0.13));

  protected readonly total = computed(() => this.subtotal() + this.impuesto());

  protected incrementar(item: CarritoItem): void {
    this.carritoService.actualizarCantidad(
      item.productoItem.idProductoItem,
      item.cantidad + 1
    );
    this.refrescarItems();
  }

  protected decrementar(item: CarritoItem): void {
    this.carritoService.actualizarCantidad(
      item.productoItem.idProductoItem,
      item.cantidad - 1
    );
    this.refrescarItems();
  }

  protected eliminarItem(idProductoItem: number): void {
    this.carritoService.eliminarItem(idProductoItem);
    this.refrescarItems();
  }

  protected limpiarCarrito(): void {
    this.carritoService.limpiarCarrito();
    this.refrescarItems();
  }

  protected formatoPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      maximumFractionDigits: 0,
    }).format(precio);
  }

  private refrescarItems(): void {
    this.items.set(this.carritoService.obtenerItems());
  }
}
