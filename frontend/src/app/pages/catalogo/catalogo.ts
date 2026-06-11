import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { map, startWith } from 'rxjs';

import { Producto } from '../../core/models/producto.model';
import { I18nService } from '../../core/i18n/i18n.service';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductoService } from '../../services/producto';

interface CatalogoFiltros {
  texto: FormControl<string>;
  categoria: FormControl<string>;
  marca: FormControl<string>;
  talla: FormControl<string>;
  color: FormControl<string>;
}

interface CatalogoFiltroValores {
  texto: string;
  categoria: string;
  marca: string;
  talla: string;
  color: string;
}

@Component({
  selector: 'app-catalogo',
  imports: [ReactiveFormsModule, ProductCard],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalogo {
  private readonly productoService = inject(ProductoService);
  private readonly route = inject(ActivatedRoute);
  protected readonly i18n = inject(I18nService);

  protected readonly filtros = new FormGroup<CatalogoFiltros>({
    texto: new FormControl('', { nonNullable: true }),
    categoria: new FormControl('', { nonNullable: true }),
    marca: new FormControl('', { nonNullable: true }),
    talla: new FormControl('', { nonNullable: true }),
    color: new FormControl('', { nonNullable: true }),
  });

  protected readonly productos = toSignal(this.productoService.obtenerProductos(), {
    initialValue: [] as Producto[],
  });

  private readonly categoriaInicial = this.route.snapshot.queryParamMap.get('categoria') ?? '';

  private readonly valoresFiltros = toSignal(
    this.filtros.valueChanges.pipe(
      map(() => this.filtros.getRawValue()),
      startWith(this.filtros.getRawValue())
    ),
    { initialValue: { ...this.filtros.getRawValue(), categoria: this.categoriaInicial } }
  );

  constructor() {
    if (this.categoriaInicial) {
      this.filtros.controls.categoria.setValue(this.categoriaInicial);
    }
  }

  protected readonly categorias = computed(() =>
    this.obtenerOpcionesUnicas(this.productos().map(producto => producto.categoria.nombre))
  );

  protected readonly marcas = computed(() =>
    this.obtenerOpcionesUnicas(this.productos().map(producto => producto.marca.nombre))
  );

  protected readonly tallas = computed(() =>
    this.obtenerOpcionesUnicas(
      this.productos().flatMap(producto => producto.items.map(item => item.talla.nombre))
    )
  );

  protected readonly colores = computed(() =>
    this.obtenerOpcionesUnicas(
      this.productos().flatMap(producto => producto.items.map(item => item.color.nombre))
    )
  );

  protected readonly productosFiltrados = computed(() => {
    const filtros = this.normalizarFiltros(this.valoresFiltros());

    return this.productos().filter(producto => this.coincideConFiltros(producto, filtros));
  });

  protected limpiarFiltros(): void {
    this.filtros.reset({
      texto: '',
      categoria: '',
      marca: '',
      talla: '',
      color: '',
    });
  }

  private coincideConFiltros(producto: Producto, filtros: CatalogoFiltroValores): boolean {
    const textoProducto = [
      producto.nombre,
      producto.descripcion,
      producto.categoria.nombre,
      producto.marca.nombre,
    ].join(' ').toLowerCase();

    const coincideTexto = !filtros.texto || textoProducto.includes(filtros.texto);
    const coincideCategoria = !filtros.categoria || producto.categoria.nombre === filtros.categoria;
    const coincideMarca = !filtros.marca || producto.marca.nombre === filtros.marca;
    const coincideTalla = !filtros.talla || producto.items.some(item => item.talla.nombre === filtros.talla);
    const coincideColor = !filtros.color || producto.items.some(item => item.color.nombre === filtros.color);

    return coincideTexto && coincideCategoria && coincideMarca && coincideTalla && coincideColor;
  }

  private normalizarFiltros(filtros: CatalogoFiltroValores): CatalogoFiltroValores {
    return {
      texto: filtros.texto.trim().toLowerCase(),
      categoria: filtros.categoria,
      marca: filtros.marca,
      talla: filtros.talla,
      color: filtros.color,
    };
  }

  private obtenerOpcionesUnicas(opciones: string[]): string[] {
    return Array.from(new Set(opciones)).sort((a, b) => a.localeCompare(b));
  }
}
