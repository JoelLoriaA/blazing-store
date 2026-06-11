import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

import { apiUrl } from '../core/services/api-config';
import { API_ENDPOINTS } from '../core/services/api-endpoints';
import { Categoria } from '../core/models/categoria.model';
import { Color } from '../core/models/color.model';
import { ImagenProducto } from '../core/models/imagen-producto.model';
import { Marca } from '../core/models/marca.model';
import { Producto } from '../core/models/producto.model';
import { ProductoItem } from '../core/models/producto-item.model';
import { Talla } from '../core/models/talla.model';

type BackendProducto = any;

interface BackendPage<T> {
  content: T[];
}

interface BackendDetalleProducto {
  producto: BackendProducto;
  items?: BackendProducto[];
  imagenes?: BackendProducto[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private readonly http = inject(HttpClient);

  private readonly _tasaImpuesto = signal<number>(0);
  readonly tasaImpuesto = this._tasaImpuesto.asReadonly();

  constructor() {
    this.http.get<{ tasaImpuesto: number }>(apiUrl(API_ENDPOINTS.catalogos.impuesto))
      .pipe(catchError(() => of({ tasaImpuesto: 0 })))
      .subscribe(res => this._tasaImpuesto.set(Number(res.tasaImpuesto) / 100));
  }

  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<BackendPage<BackendProducto> | BackendProducto[]>(
      apiUrl(API_ENDPOINTS.productos.listar)
    ).pipe(
      map((respuesta) => Array.isArray(respuesta) ? respuesta : respuesta.content),
      map((productos) => productos.map(producto => this.mapearProducto(producto))),
      map((productos) => productos.filter(producto => producto.activo))
    );
  }

  obtenerProductoPorId(id: number): Observable<Producto | undefined> {
    return this.http.get<BackendDetalleProducto | BackendProducto>(
      apiUrl(API_ENDPOINTS.productos.detalle(id))
    ).pipe(
      map((respuesta) => {
        if ('producto' in respuesta) {
          return this.mapearProducto({
            ...respuesta.producto,
            items: respuesta.items ?? respuesta.producto.items,
            imagenes: respuesta.imagenes ?? respuesta.producto.imagenes,
          });
        }

        return this.mapearProducto(respuesta);
      }),
      catchError(() => of(undefined))
    );
  }

  buscarProductos(texto: string, categoria: string, precioMax?: number): Observable<Producto[]> {
    let params = new HttpParams();

    if (texto.trim()) {
      params = params.set('nombre', texto.trim());
    }

    return this.http.get<BackendProducto[]>(
      apiUrl(API_ENDPOINTS.productos.buscar),
      { params }
    ).pipe(
      map((productos) => productos.map(producto => this.mapearProducto(producto))),
      map((productos) => productos.filter(producto => producto.activo)),
      map((productos) => productos.filter(producto => {
        const coincideCategoria = !categoria || producto.categoria.nombre === categoria;
        const coincidePrecio = !precioMax || producto.items.some(item => item.precio <= precioMax);

        return coincideCategoria && coincidePrecio;
      }))
    );
  }

  private mapearProducto(producto: BackendProducto): Producto {
    const categorias = this.obtenerCategorias(producto);

    return {
      idProducto: Number(producto.idProducto),
      nombre: String(producto.nombre ?? ''),
      descripcion: String(producto.descripcion ?? ''),
      marca: this.mapearMarca(producto.marca),
      categoria: categorias[0] ?? this.categoriaSinAsignar(),
      tieneImpuesto: Boolean(producto.aplicaImpuesto ?? producto.tieneImpuesto),
      activo: Boolean(producto.activo ?? true),
      imagenes: this.mapearImagenes(producto.imagenes),
      items: this.mapearItems(producto.items),
    };
  }

  private obtenerCategorias(producto: BackendProducto): Categoria[] {
    if (Array.isArray(producto.categorias)) {
      return producto.categorias.map((categoria: BackendProducto) => this.mapearCategoria(categoria));
    }

    if (producto.categoria) {
      return [this.mapearCategoria(producto.categoria)];
    }

    return [];
  }

  private mapearMarca(marca?: BackendProducto): Marca {
    return {
      idMarca: Number(marca?.idMarca ?? 0),
      nombre: String(marca?.nombre ?? 'Sin marca'),
      descripcion: String(marca?.descripcion ?? ''),
      activo: Boolean(marca?.activo ?? true),
    };
  }

  private mapearCategoria(categoria?: BackendProducto): Categoria {
    return {
      idCategoria: Number(categoria?.idCategoria ?? 0),
      nombre: String(categoria?.nombre ?? 'Sin categoria'),
      descripcion: String(categoria?.descripcion ?? ''),
      activo: Boolean(categoria?.activo ?? true),
    };
  }

  private categoriaSinAsignar(): Categoria {
    return this.mapearCategoria();
  }

  private mapearItems(items?: BackendProducto[]): ProductoItem[] {
    if (!Array.isArray(items)) {
      return [];
    }

    return items.map((item) => ({
      idProductoItem: Number(item.idProductoItem),
      sku: String(item.sku ?? ''),
      talla: this.mapearTalla(item.talla),
      color: this.mapearColor(item.color),
      precio: Number(item.precioVenta ?? item.precio ?? 0),
      stock: Number(item.stock ?? 0),
      activo: Boolean(item.activo ?? true),
    }));
  }

  private mapearTalla(talla?: BackendProducto): Talla {
    return {
      idTalla: Number(talla?.idTalla ?? 0),
      nombre: String(talla?.nombre ?? 'Unica'),
      descripcion: String(talla?.descripcion ?? ''),
      activo: Boolean(talla?.activo ?? true),
    };
  }

  private mapearColor(color?: BackendProducto): Color {
    return {
      idColor: Number(color?.idColor ?? 0),
      nombre: String(color?.nombre ?? 'Sin color'),
      codigoHex: String(color?.codigoHex ?? ''),
      activo: Boolean(color?.activo ?? true),
    };
  }

  private mapearImagenes(imagenes?: BackendProducto[]): ImagenProducto[] {
    if (!Array.isArray(imagenes)) {
      return [];
    }

    return imagenes.map((imagen, index) => ({
      idImagenProducto: Number(imagen.idImagenProducto ?? imagen.idImagen ?? index + 1),
      url: String(imagen.url ?? imagen.urlImagen ?? ''),
      textoAlternativo: String(imagen.textoAlternativo ?? ''),
      principal: Boolean(imagen.principal ?? index === 0),
      orden: Number(imagen.orden ?? index + 1),
    }));
  }
}
