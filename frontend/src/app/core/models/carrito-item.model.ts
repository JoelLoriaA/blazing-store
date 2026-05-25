export interface Producto {
  [key: string]: any;
}

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}