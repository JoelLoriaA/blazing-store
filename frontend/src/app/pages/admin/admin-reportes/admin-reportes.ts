import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AdminService, ReporteCliente, ReporteTopProducto } from '../../../services/admin';

@Component({
  selector: 'app-admin-reportes',
  imports: [RouterLink],
  templateUrl: './admin-reportes.html',
  styleUrl: './admin-reportes.css',
})
export class AdminReportes {
  private readonly adminService = inject(AdminService);

  protected readonly clientes = signal<ReporteCliente[]>([]);
  protected readonly topProductos = signal<ReporteTopProducto[]>([]);
  protected readonly mensaje = signal('');

  constructor() {
    this.cargar();
  }

  protected descargarClientes(): void {
    this.adminService.descargarReporteClientesPdf().subscribe({
      next: (blob) => this.descargar(blob, 'reporte-clientes-mes.pdf'),
      error: () => this.mensaje.set('No pudimos descargar el reporte de clientes.'),
    });
  }

  protected descargarTopProductos(): void {
    this.adminService.descargarReporteTopProductosPdf().subscribe({
      next: (blob) => this.descargar(blob, 'reporte-top-productos.pdf'),
      error: () => this.mensaje.set('No pudimos descargar el reporte de productos.'),
    });
  }

  private cargar(): void {
    this.adminService.reporteClientes().subscribe({
      next: (clientes) => this.clientes.set(clientes),
      error: () => this.mensaje.set('No pudimos cargar ventas por cliente.'),
    });

    this.adminService.reporteTopProductos().subscribe({
      next: (topProductos) => this.topProductos.set(topProductos),
      error: () => this.mensaje.set('No pudimos cargar top productos.'),
    });
  }

  private descargar(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }
}
