import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ImagenProducto } from '../../core/models/imagen-producto.model';
import { Producto } from '../../core/models/producto.model';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly producto = input.required<Producto>();
  protected readonly imagenConError = signal(false);
  private readonly productoService = inject(ProductoService);

  protected readonly imagenPrincipal = computed<ImagenProducto | undefined>(() => {
    const imagenes = this.producto().imagenes;

    return imagenes.find(imagen => imagen.principal) ?? imagenes[0];
  });

  protected readonly imagenVisible = computed(() => {
    const imagen = this.imagenPrincipal();

    if (!imagen?.url || this.imagenConError()) {
      return undefined;
    }

    return imagen;
  });

  protected readonly itemsActivos = computed(() =>
    this.producto().items.filter(item => item.activo)
  );

  protected readonly precioDesde = computed(() => {
    const preciosDisponibles = this.itemsActivos()
      .filter(item => item.stock > 0)
      .map(item => item.precio);

    if (preciosDisponibles.length === 0) {
      return undefined;
    }

    const precioBase = Math.min(...preciosDisponibles);
    if (!this.producto().tieneImpuesto) {
      return precioBase;
    }

    const tasa = this.productoService.tasaImpuesto();
    return precioBase * (1 + tasa);
  });

  protected readonly stockTotal = computed(() =>
    this.itemsActivos().reduce((total, item) => total + item.stock, 0)
  );

  protected readonly hayStock = computed(() => this.stockTotal() > 0);

  protected readonly textoStock = computed(() => {
    const stock = this.stockTotal();

    if (stock === 0) {
      return 'Agotado';
    }

    return stock === 1 ? '1 disponible' : `${stock} disponibles`;
  });

  protected readonly detalleUrl = computed(() => `/producto/${this.producto().idProducto}`);

  protected formatoPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      maximumFractionDigits: 0,
    }).format(precio);
  }

  protected ocultarImagenRota(): void {
    this.imagenConError.set(true);
  }
}
