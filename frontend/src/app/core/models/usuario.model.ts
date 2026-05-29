import { Direccion } from './direccion.model';

export interface Usuario {
  idUsuario?: number;
  nombre: string;
  apellidos: string;
  correo: string;
  password: string;
  rol?: string;
  telefono?: string;
  direcciones?: Direccion[];
  activo?: boolean;
}
