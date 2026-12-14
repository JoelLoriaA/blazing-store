import { Direccion } from './direccion.model';
import { OrdenDetalle } from './orden-detalle.model';
import { Usuario } from './usuario.model';

export type EstadoOrden = 'Pendiente' | 'Pagada' | 'Enviada' | 'Cancelada' | 'Completada';

export interface Orden {
  idOrden: number;
  usuario: Usuario;
  direccionEnvio: Direccion;
  detalles: OrdenDetalle[];
  subtotal: number;
  impuesto: number;
  costoEnvio: number;
  total: number;
  estado: EstadoOrden;
  fechaCreacion: string;
}
