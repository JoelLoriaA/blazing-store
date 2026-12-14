import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../core/i18n/i18n.service';
import { Empresa, ParametroSistema, AdminService } from '../../../services/admin';

@Component({
  selector: 'app-admin-configuracion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-configuracion.html',
  styleUrl: './admin-configuracion.css',
})
export class AdminConfiguracion {
  private readonly adminService = inject(AdminService);
  protected readonly i18n = inject(I18nService);

  protected readonly parametros = signal<ParametroSistema[]>([]);
  protected readonly mensaje = signal('');

  protected readonly empresaForm = new FormGroup({
    idEmpresa: new FormControl<number | null>(null),
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    cedulaJuridica: new FormControl('', { nonNullable: true }),
    direccion: new FormControl('', { nonNullable: true }),
    telefono: new FormControl('', { nonNullable: true }),
    correo: new FormControl('', { nonNullable: true }),
    logoUrl: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    this.cargar();
  }

  protected guardarEmpresa(): void {
    this.empresaForm.markAllAsTouched();
    if (this.empresaForm.invalid) {
      this.mensaje.set(this.i18n.t('admin.config.companyRequired'));
      return;
    }

    this.adminService.actualizarEmpresa(this.empresaForm.getRawValue() as Empresa).subscribe({
      next: (empresa) => {
        this.empresaForm.patchValue(empresa);
        this.mensaje.set(this.i18n.t('admin.config.companySaved'));
      },
      error: () => this.mensaje.set(this.i18n.t('admin.config.companyError')),
    });
  }

  protected actualizarParametro(parametro: ParametroSistema, input: HTMLInputElement): void {
    this.adminService.actualizarParametro(parametro.nombre, input.value).subscribe({
      next: (parametros) => {
        this.parametros.set(parametros);
        this.mensaje.set(this.i18n.t('admin.config.paramSaved', { name: parametro.nombre }));
      },
      error: () => this.mensaje.set(this.i18n.t('admin.config.paramError', { name: parametro.nombre })),
    });
  }

  private cargar(): void {
    this.adminService.obtenerEmpresa().subscribe({
      next: (empresa) => this.empresaForm.patchValue(empresa),
      error: () => this.mensaje.set(this.i18n.t('admin.config.companyLoadError')),
    });

    this.adminService.listarParametros().subscribe({
      next: (parametros) => this.parametros.set(parametros),
      error: () => this.mensaje.set(this.i18n.t('admin.config.paramsLoadError')),
    });
  }
}
