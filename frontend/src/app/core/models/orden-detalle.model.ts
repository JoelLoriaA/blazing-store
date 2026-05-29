import { ProductoItem } from './producto-item.model';

export interface OrdenDetalle {
  idOrdenDetalle: number;
  productoItem: ProductoItem;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}
