import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Empresa, ParametroSistema, AdminService } from '../../../services/admin';

@Component({
  selector: 'app-admin-configuracion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-configuracion.html',
  styleUrl: './admin-configuracion.css',
})
export class AdminConfiguracion {
  private readonly adminService = inject(AdminService);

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
      this.mensaje.set('Ingrese al menos el nombre de la empresa.');
      return;
    }

    this.adminService.actualizarEmpresa(this.empresaForm.getRawValue() as Empresa).subscribe({
      next: (empresa) => {
        this.empresaForm.patchValue(empresa);
        this.mensaje.set('Datos de empresa actualizados.');
      },
      error: () => this.mensaje.set('No pudimos actualizar la empresa.'),
    });
  }

  protected actualizarParametro(parametro: ParametroSistema, input: HTMLInputElement): void {
    this.adminService.actualizarParametro(parametro.nombre, input.value).subscribe({
      next: (parametros) => {
        this.parametros.set(parametros);
        this.mensaje.set(`Parametro ${parametro.nombre} actualizado.`);
      },
      error: () => this.mensaje.set(`No pudimos actualizar ${parametro.nombre}.`),
    });
  }

  private cargar(): void {
    this.adminService.obtenerEmpresa().subscribe({
      next: (empresa) => this.empresaForm.patchValue(empresa),
      error: () => this.mensaje.set('No pudimos cargar datos de empresa.'),
    });

    this.adminService.listarParametros().subscribe({
      next: (parametros) => this.parametros.set(parametros),
      error: () => this.mensaje.set('No pudimos cargar parametros.'),
    });
  }
}
