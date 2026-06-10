import { ProductoItem } from './producto-item.model';

export interface CarritoItem {
  idCarritoItem: number;
  productoItem: ProductoItem;
  cantidad: number;
  subtotal: number;
  nombreProducto?: string;
  imagenUrl?: string;
}
