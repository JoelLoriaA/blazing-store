import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { Producto } from '../../core/models/producto.model';
import { I18nService } from '../../core/i18n/i18n.service';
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
  protected readonly i18n = inject(I18nService);

  private readonly productos = toSignal(this.productoService.obtenerProductos(), {
    initialValue: [] as Producto[],
  });

  protected readonly productosDestacados = computed(() =>
    this.productos()
      .filter(producto => producto.items.some(item => item.activo && item.stock > 0))
      .slice(0, 3)
  );

  protected readonly featuredCategories = computed<readonly FeaturedCategory[]>(() => [
    {
      name: this.i18n.t('home.category.clothing'),
      description: this.i18n.t('home.category.clothing.copy'),
      queryCategory: 'Ropa',
      imageUrl: '/images/home/ropa.jpg',
    },
    {
      name: this.i18n.t('home.category.shoes'),
      description: this.i18n.t('home.category.shoes.copy'),
      queryCategory: 'Calzado',
      imageUrl: '/images/home/calzado.jpg',
      imagePosition: 'center 75%',
    },
    {
      name: this.i18n.t('home.category.accessories'),
      description: this.i18n.t('home.category.accessories.copy'),
      queryCategory: 'Accesorios',
      imageUrl: '/images/home/accesorios.jpg',
    },
  ]);
}
