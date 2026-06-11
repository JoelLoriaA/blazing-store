import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { Producto } from '../../core/models/producto.model';
import { ProductoService } from '../../services/producto';
import { ProductCard } from '../../shared/product-card/product-card';

interface FeaturedCategory {
  readonly name: string;
  readonly description: string;
  readonly queryCategory: string;
  readonly imageUrl: string;
  readonly imagePosition?: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly productoService = inject(ProductoService);

  private readonly productos = toSignal(this.productoService.obtenerProductos(), {
    initialValue: [] as Producto[],
  });

  protected readonly productosDestacados = computed(() =>
    this.productos()
      .filter(producto => producto.items.some(item => item.activo && item.stock > 0))
      .slice(0, 3)
  );

  protected readonly featuredCategories: readonly FeaturedCategory[] = [
    {
      name: 'Ropa',
      description: 'Hoodies, camisetas y capas urbanas con presencia limpia.',
      queryCategory: 'Ropa',
      imageUrl: '/images/home/ropa.jpg',
    },
    {
      name: 'Calzado',
      description: 'Siluetas seleccionadas para completar rotaciones premium.',
      queryCategory: 'Calzado',
      imageUrl: '/images/home/calzado.jpg',
      imagePosition: 'center 75%',
    },
    {
      name: 'Accesorios',
      description: 'Detalles funcionales para cerrar cada outfit con intencion.',
      queryCategory: 'Accesorios',
      imageUrl: '/images/home/accesorios.jpg',
    },
  ];
}
