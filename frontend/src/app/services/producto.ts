import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Producto } from '../core/models/producto.model';
import { MOCK_PRODUCTOS } from '../core/mocks/productos.mock';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  obtenerProductos(): Observable<Producto[]> {
    return of(MOCK_PRODUCTOS);
  }

  obtenerProductoPorId(id: number): Observable<Producto | undefined> {
    const producto = MOCK_PRODUCTOS.find(p => p.idProducto === id);
    return of(producto);
  }

  buscarProductos(texto: string, categoria: string, precioMax?: number): Observable<Producto[]> {
    const textoNormalizado = texto.trim().toLowerCase();

    const productosFiltrados = MOCK_PRODUCTOS.filter(producto => {
      const coincideTexto =
        !textoNormalizado ||
        producto.nombre.toLowerCase().includes(textoNormalizado) ||
        producto.descripcion.toLowerCase().includes(textoNormalizado) ||
        producto.marca.nombre.toLowerCase().includes(textoNormalizado) ||
        producto.categoria.nombre.toLowerCase().includes(textoNormalizado);

      const coincideCategoria =
        !categoria || producto.categoria.nombre === categoria;

      const coincidePrecio =
        !precioMax || producto.items.some(item => item.precio <= precioMax);

      return coincideTexto && coincideCategoria && coincidePrecio;
    });

    return of(productosFiltrados);
  }
}
