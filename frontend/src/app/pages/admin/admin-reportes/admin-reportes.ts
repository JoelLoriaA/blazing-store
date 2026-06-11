import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../core/i18n/i18n.service';
import { AdminService, ReporteCliente, ReporteTopProducto } from '../../../services/admin';

@Component({
  selector: 'app-admin-reportes',
  imports: [RouterLink],
  templateUrl: './admin-reportes.html',
  styleUrl: './admin-reportes.css',
})
export class AdminReportes {
  private readonly adminService = inject(AdminService);
  protected readonly i18n = inject(I18nService);

  protected readonly clientes = signal<ReporteCliente[]>([]);
  protected readonly topProductos = signal<ReporteTopProducto[]>([]);
  protected readonly mensaje = signal('');

  constructor() {
    this.cargar();
  }

  protected descargarClientes(): void {
    this.adminService.descargarReporteClientesPdf().subscribe({
      next: (blob) => this.descargar(blob, 'reporte-clientes-mes.pdf'),
      error: () => this.mensaje.set(this.i18n.t('admin.reports.clientsError')),
    });
  }

  protected descargarTopProductos(): void {
    this.adminService.descargarReporteTopProductosPdf().subscribe({
      next: (blob) => this.descargar(blob, 'reporte-top-productos.pdf'),
      error: () => this.mensaje.set(this.i18n.t('admin.reports.productsError')),
    });
  }

  private cargar(): void {
    this.adminService.reporteClientes().subscribe({
      next: (clientes) => this.clientes.set(clientes),
      error: () => this.mensaje.set(this.i18n.t('admin.reports.clientsLoadError')),
    });

    this.adminService.reporteTopProductos().subscribe({
      next: (topProductos) => this.topProductos.set(topProductos),
      error: () => this.mensaje.set(this.i18n.t('admin.reports.productsLoadError')),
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
