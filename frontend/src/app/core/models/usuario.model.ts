export interface Usuario {
  idUsuario?: number;
  nombre: string;
  apellidos: string;
  correo: string;
  password: string;
  rol?: string;
}