import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map, switchMap } from 'rxjs';

import { Categoria } from '../core/models/categoria.model';
import { Color } from '../core/models/color.model';
import { Marca } from '../core/models/marca.model';
import { Talla } from '../core/models/talla.model';
import { apiUrl } from '../core/services/api-config';
import { API_ENDPOINTS } from '../core/services/api-endpoints';

type BackendProducto = any;

export interface AdminProductoDto {
  nombre: string;
  descripcion: string;
  temporada: string;
  precioBase: number;
  aplicaImpuesto: boolean;
  idMarca: number;
  idCondicion: number;
  idGenero: number;
  idCategorias: number[];
}

export interface AdminItemDto {
  idProducto: number;
  idTalla: number;
  idColor: number;
  idEstadoProductoItem: number;
  sku: string;
  precioVenta: number;
  costoCompra: number;
  stock: number;
  autenticado: boolean;
}

export interface AdminImagenDto {
  urlImagen: string;
  principal: boolean;
}

export interface AdminProducto {
  idProducto: number;
  nombre: string;
  descripcion: string;
  temporada: string;
  precioBase: number;
  aplicaImpuesto: boolean;
  activo: boolean;
  marca: Marca;
  condicion: any;
  genero: any;
  categorias: Categoria[];
  imagenPrincipal: string;
  imagenes: { idImagen: number; urlImagen: string; principal: boolean }[];
  items: AdminProductoItem[];
  stockTotal: number;
}

export interface AdminProductoItem {
  idProductoItem: number;
  sku: string;
  talla: Talla;
  color: Color;
  precioVenta: number;
  costoCompra: number;
  stock: number;
  activo: boolean;
  autenticado: boolean;
  idEstadoProductoItem: number;
}

export interface AdminCatalogos {
  categorias: Categoria[];
  marcas: Marca[];
  tallas: Talla[];
  colores: Color[];
  generos: any[];
  condiciones: any[];
}

export interface ParametroSistema {
  idParametro: number;
  nombre: string;
  valor: string;
  descripcion: string;
}

export interface Empresa {
  idEmpresa?: number;
  nombre: string;
  cedulaJuridica: string;
  direccion: string;
  telefono: string;
  correo: string;
  logoUrl: string;
}

export interface ReporteCliente {
  idCliente: number;
  nombreCliente: string;
  totalComprado: number;
}

export interface ReporteTopProducto {
  idCategoria: number;
  nombreCategoria: string;
  idProducto: number;
  nombreProducto: string;
  totalVendido: number;
  ranking: number;
}

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private readonly http = inject(HttpClient);

  cargarCatalogos(): Observable<AdminCatalogos> {
    return forkJoin({
      categorias: this.http.get<Categoria[]>(apiUrl(API_ENDPOINTS.categorias.listar)),
      marcas: this.http.get<Marca[]>(apiUrl(API_ENDPOINTS.marcas.listar)),
      tallas: this.http.get<Talla[]>(apiUrl(API_ENDPOINTS.catalogos.tallas)),
      colores: this.http.get<Color[]>(apiUrl(API_ENDPOINTS.catalogos.colores)),
      generos: this.http.get<any[]>(apiUrl(API_ENDPOINTS.catalogos.generos)),
      condiciones: this.http.get<any[]>(apiUrl(API_ENDPOINTS.catalogos.condiciones)),
    });
  }

  buscarProductos(filtros: {
    nombre?: string;
    idCategoria?: number | null;
    idMarca?: number | null;
    idTalla?: number | null;
    idColor?: number | null;
  }): Observable<AdminProducto[]> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filtros)) {
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<BackendProducto[] | { content: BackendProducto[] }>(
      apiUrl(API_ENDPOINTS.productos.buscar),
      { params }
    ).pipe(
      map((respuesta) => Array.isArray(respuesta) ? respuesta : respuesta.content),
      map((productos) => productos.map(producto => this.mapearProducto(producto)))
    );
  }

  crearProducto(dto: AdminProductoDto): Observable<AdminProducto[]> {
    return this.http.post<unknown>(apiUrl(API_ENDPOINTS.productos.admin), dto)
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  crearProductoDetalle(dto: AdminProductoDto): Observable<AdminProducto> {
    return this.http.post<BackendProducto>(apiUrl(API_ENDPOINTS.productos.admin), dto)
      .pipe(map((producto) => this.mapearProducto(producto)));
  }

  actualizarProducto(id: number, dto: AdminProductoDto): Observable<AdminProducto[]> {
    return this.http.put<unknown>(apiUrl(API_ENDPOINTS.productos.adminActualizar(id)), dto)
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  eliminarProducto(id: number): Observable<AdminProducto[]> {
    return this.http.delete<unknown>(apiUrl(API_ENDPOINTS.productos.adminEliminar(id)))
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  agregarImagen(idProducto: number, dto: AdminImagenDto): Observable<AdminProducto[]> {
    return this.http.post<unknown>(apiUrl(API_ENDPOINTS.productos.imagenes(idProducto)), dto)
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  eliminarImagen(idImagen: number): Observable<AdminProducto[]> {
    return this.http.delete<unknown>(apiUrl(API_ENDPOINTS.productos.eliminarImagen(idImagen)))
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  crearItem(dto: AdminItemDto): Observable<AdminProducto[]> {
    return this.http.post<unknown>(apiUrl(API_ENDPOINTS.productos.items), dto)
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  actualizarItem(id: number, dto: AdminItemDto): Observable<AdminProducto[]> {
    return this.http.put<unknown>(apiUrl(API_ENDPOINTS.productos.actualizarItem(id)), dto)
      .pipe(switchMap(() => this.buscarProductos({})));
  }

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(apiUrl(API_ENDPOINTS.categorias.listar));
  }

  guardarCategoria(dto: Partial<Categoria>, id?: number): Observable<Categoria[]> {
    const request = id
      ? this.http.put<unknown>(apiUrl(API_ENDPOINTS.categorias.actualizar(id)), dto)
      : this.http.post<unknown>(apiUrl(API_ENDPOINTS.categorias.admin), dto);
    return request.pipe(switchMap(() => this.listarCategorias()));
  }

  eliminarCategoria(id: number): Observable<Categoria[]> {
    return this.http.delete<unknown>(apiUrl(API_ENDPOINTS.categorias.eliminar(id)))
      .pipe(switchMap(() => this.listarCategorias()));
  }

  listarMarcas(): Observable<Marca[]> {
    return this.http.get<Marca[]>(apiUrl(API_ENDPOINTS.marcas.listar));
  }

  guardarMarca(dto: Partial<Marca>, id?: number): Observable<Marca[]> {
    const request = id
      ? this.http.put<unknown>(apiUrl(API_ENDPOINTS.marcas.actualizar(id)), dto)
      : this.http.post<unknown>(apiUrl(API_ENDPOINTS.marcas.admin), dto);
    return request.pipe(switchMap(() => this.listarMarcas()));
  }

  eliminarMarca(id: number): Observable<Marca[]> {
    return this.http.delete<unknown>(apiUrl(API_ENDPOINTS.marcas.eliminar(id)))
      .pipe(switchMap(() => this.listarMarcas()));
  }

  listarParametros(): Observable<ParametroSistema[]> {
    return this.http.get<ParametroSistema[]>(apiUrl(API_ENDPOINTS.admin.parametros));
  }

  actualizarParametro(nombre: string, valor: string): Observable<ParametroSistema[]> {
    return this.http.put<unknown>(apiUrl(`${API_ENDPOINTS.admin.parametros}/${nombre}`), { valor })
      .pipe(switchMap(() => this.listarParametros()));
  }

  obtenerEmpresa(): Observable<Empresa> {
    return this.http.get<Empresa>(apiUrl(API_ENDPOINTS.empresa));
  }

  actualizarEmpresa(empresa: Empresa): Observable<Empresa> {
    return this.http.put<Empresa>(apiUrl(API_ENDPOINTS.admin.empresa), empresa);
  }

  reporteClientes(): Observable<ReporteCliente[]> {
    return this.http.get<ReporteCliente[]>(apiUrl(API_ENDPOINTS.admin.reportesClientes));
  }

  reporteTopProductos(): Observable<ReporteTopProducto[]> {
    return this.http.get<ReporteTopProducto[]>(apiUrl(API_ENDPOINTS.admin.reportesTopProductos));
  }

  descargarReporteClientesPdf(): Observable<Blob> {
    return this.http.get(apiUrl(API_ENDPOINTS.admin.reportesClientesPdf), { responseType: 'blob' });
  }

  descargarReporteTopProductosPdf(): Observable<Blob> {
    return this.http.get(apiUrl(API_ENDPOINTS.admin.reportesTopProductosPdf), { responseType: 'blob' });
  }

  private mapearProducto(producto: BackendProducto): AdminProducto {
    const items = this.mapearItems(producto.items);
    const imagenes = this.mapearImagenes(producto.imagenes);
    return {
      idProducto: Number(producto.idProducto),
      nombre: String(producto.nombre ?? ''),
      descripcion: String(producto.descripcion ?? ''),
      temporada: String(producto.temporada ?? ''),
      precioBase: Number(producto.precioBase ?? 0),
      aplicaImpuesto: Boolean(producto.aplicaImpuesto ?? producto.tieneImpuesto),
      activo: Boolean(producto.activo ?? true),
      marca: this.mapearMarca(producto.marca),
      condicion: producto.condicion ?? null,
      genero: producto.genero ?? null,
      categorias: Array.isArray(producto.categorias) ? producto.categorias.map((c: any) => this.mapearCategoria(c)) : [],
      imagenPrincipal: imagenes.find(imagen => imagen.principal)?.urlImagen ?? imagenes[0]?.urlImagen ?? '',
      imagenes,
      items,
      stockTotal: items.reduce((total, item) => total + item.stock, 0),
    };
  }

  private mapearItems(items?: BackendProducto[]): AdminProductoItem[] {
    if (!Array.isArray(items)) {
      return [];
    }

    return items.map((item) => ({
      idProductoItem: Number(item.idProductoItem),
      sku: String(item.sku ?? ''),
      talla: this.mapearTalla(item.talla),
      color: this.mapearColor(item.color),
      precioVenta: Number(item.precioVenta ?? item.precio ?? 0),
      costoCompra: Number(item.costoCompra ?? 0),
      stock: Number(item.stock ?? 0),
      activo: Boolean(item.activo ?? true),
      autenticado: Boolean(item.autenticado ?? false),
      idEstadoProductoItem: Number(item.estadoProductoItem?.idEstadoProductoItem ?? item.idEstadoProductoItem ?? 1),
    }));
  }

  private mapearImagenes(imagenes?: BackendProducto[]): { idImagen: number; urlImagen: string; principal: boolean }[] {
    if (!Array.isArray(imagenes)) {
      return [];
    }

    return imagenes.map((imagen, index) => ({
      idImagen: Number(imagen.idImagen ?? imagen.idImagenProducto ?? index + 1),
      urlImagen: String(imagen.urlImagen ?? imagen.url ?? ''),
      principal: Boolean(imagen.principal ?? index === 0),
    }));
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

  private mapearTalla(talla?: BackendProducto): Talla {
    return {
      idTalla: Number(talla?.idTalla ?? 0),
      nombre: String(talla?.nombre ?? 'Unica'),
      descripcion: String(talla?.descripcion ?? talla?.tipoTalla ?? ''),
      tipoTalla: String(talla?.tipoTalla ?? talla?.descripcion ?? ''),
      orden: Number(talla?.orden ?? 0),
      activo: Boolean(talla?.activo ?? true),
    };
  }

  private mapearColor(color?: BackendProducto): Color {
    return {
      idColor: Number(color?.idColor ?? 0),
      nombre: String(color?.nombre ?? 'Sin color'),
      codigoHex: String(color?.codigoHex ?? color?.codigo_hex ?? ''),
      activo: Boolean(color?.activo ?? true),
    };
  }
}
