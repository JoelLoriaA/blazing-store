import { Categoria } from './categoria.model';
import { ImagenProducto } from './imagen-producto.model';
import { Marca } from './marca.model';
import { ProductoItem } from './producto-item.model';

export interface Producto {
  idProducto: number;
  nombre: string;
  descripcion: string;
  marca: Marca;
  categoria: Categoria;
  tieneImpuesto: boolean;
  activo: boolean;
  imagenes: ImagenProducto[];
  items: ProductoItem[];
}
