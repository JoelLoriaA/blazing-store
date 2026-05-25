import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

interface FeaturedCategory {
  readonly name: string;
  readonly description: string;
  readonly imageUrl: string;
  readonly alt: string;
}

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly featuredCategories: readonly FeaturedCategory[] = [
    {
      name: 'Streetwear',
      description: 'Hoodies, camisetas y capas urbanas con presencia limpia.',
      imageUrl: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
      alt: 'Chaqueta urbana premium en fondo oscuro',
    },
    {
      name: 'Sneakers',
      description: 'Siluetas seleccionadas para completar rotaciones premium.',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      alt: 'Sneaker rojo sobre fondo urbano',
    },
    {
      name: 'Accesorios',
      description: 'Detalles funcionales para cerrar cada outfit con intencion.',
      imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
      alt: 'Lentes oscuros como accesorio urbano',
    },
  ];
}
