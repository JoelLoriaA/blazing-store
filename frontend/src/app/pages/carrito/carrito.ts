import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CarritoItem } from '../../core/models/carrito-item.model';
import { CarritoResumen, CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Carrito {
  private readonly carritoService = inject(CarritoService);

  protected readonly carrito = signal<CarritoResumen>({
    items: [],
    direcciones: [],
    subtotal: 0,
    impuesto: 0,
    costoEnvio: 0,
    total: 0,
  });
  protected readonly cargando = signal(true);
  protected readonly mensajeError = signal('');

  protected readonly items = computed(() => this.carrito().items);

  protected readonly hayItems = computed(() => this.items().length > 0);

  protected readonly subtotal = computed(() => this.carrito().subtotal);

  protected readonly impuesto = computed(() => this.carrito().impuesto);

  protected readonly costoEnvio = computed(() => this.carrito().costoEnvio);

  protected readonly total = computed(() => this.carrito().total);

  constructor() {
    this.cargarCarrito();
  }

  protected incrementar(item: CarritoItem): void {
    this.carritoService.actualizarCantidad(
      item.idCarritoItem,
      item.cantidad + 1
    ).subscribe({
      next: (carrito) => this.carrito.set(carrito),
      error: () => this.mensajeError.set('No pudimos actualizar la cantidad.'),
    });
  }

  protected decrementar(item: CarritoItem): void {
    if (item.cantidad <= 1) {
      this.eliminarItem(item.idCarritoItem);
      return;
    }

    this.carritoService.actualizarCantidad(
      item.idCarritoItem,
      item.cantidad - 1
    ).subscribe({
      next: (carrito) => this.carrito.set(carrito),
      error: () => this.mensajeError.set('No pudimos actualizar la cantidad.'),
    });
  }

  protected eliminarItem(idCarritoItem: number): void {
    this.carritoService.eliminarItem(idCarritoItem).subscribe({
      next: (carrito) => this.carrito.set(carrito),
      error: () => this.mensajeError.set('No pudimos eliminar el item.'),
    });
  }

  protected nombreItem(item: CarritoItem): string {
    return item.nombreProducto || `Producto item #${item.productoItem.idProductoItem}`;
  }

  protected formatoPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      maximumFractionDigits: 0,
    }).format(precio);
  }

  private cargarCarrito(): void {
    this.cargando.set(true);
    this.mensajeError.set('');

    this.carritoService.obtenerCarrito().subscribe({
      next: (carrito) => {
        this.carrito.set(carrito);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.mensajeError.set('No pudimos cargar el carrito.');
      },
    });
  }
}
