export interface Direccion {
  idDireccion: number;
  provincia: string;
  canton: string;
  distrito: string;
  detalle: string;
  codigoPostal?: string;
  principal: boolean;
}
