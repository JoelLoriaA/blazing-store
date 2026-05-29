import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ImagenProducto } from '../../core/models/imagen-producto.model';
import { Producto } from '../../core/models/producto.model';

@Component({
  selector: 'app-product-card',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly producto = input.required<Producto>();

  protected readonly imagenPrincipal = computed<ImagenProducto | undefined>(() => {
    const imagenes = this.producto().imagenes;

    return imagenes.find(imagen => imagen.principal) ?? imagenes[0];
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

    return Math.min(...preciosDisponibles);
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
}
