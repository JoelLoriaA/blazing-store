import { Color } from './color.model';
import { Talla } from './talla.model';

export interface ProductoItem {
  idProductoItem: number;
  sku: string;
  talla: Talla;
  color: Color;
  precio: number;
  stock: number;
  activo: boolean;
}
