import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../core/i18n/i18n.service';
import { Marca } from '../../../core/models/marca.model';
import { AdminService } from '../../../services/admin';

@Component({
  selector: 'app-admin-marcas',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-marcas.html',
  styleUrl: './admin-marcas.css',
})
export class AdminMarcas {
  private readonly adminService = inject(AdminService);
  protected readonly i18n = inject(I18nService);

  protected readonly marcas = signal<Marca[]>([]);
  protected readonly seleccionada = signal<Marca | null>(null);
  protected readonly mensaje = signal('');
  protected readonly mensajeTipo = signal<'success' | 'error' | ''>('');

  protected readonly form = new FormGroup({
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    descripcion: new FormControl('', { nonNullable: true }),
    activo: new FormControl(true, { nonNullable: true }),
  });

  constructor() {
    this.cargar();
  }

  protected editar(marca: Marca): void {
    this.seleccionada.set(marca);
    this.form.patchValue(marca);
  }

  protected nueva(): void {
    this.seleccionada.set(null);
    this.form.reset({ nombre: '', descripcion: '', activo: true });
  }

  protected guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.mostrarError(this.i18n.t('admin.brands.nameRequired'));
      return;
    }

    const seleccionada = this.seleccionada();
    this.adminService.guardarMarca(this.form.getRawValue(), seleccionada?.idMarca).subscribe({
      next: (marcas) => {
        this.marcas.set(marcas);
        this.nueva();
        this.mostrarExito(this.i18n.t('admin.brands.saved'));
      },
      error: () => this.mostrarError(this.i18n.t('admin.brands.saveError')),
    });
  }

  protected eliminar(marca: Marca): void {
    this.adminService.eliminarMarca(marca.idMarca).subscribe({
      next: (marcas) => {
        this.marcas.set(marcas);
        this.mostrarExito(this.i18n.t('admin.brands.deleted'));
      },
      error: () => this.mostrarError(this.i18n.t('admin.brands.deleteError')),
    });
  }

  private cargar(): void {
    this.adminService.listarMarcas().subscribe({
      next: (marcas) => this.marcas.set(marcas),
      error: () => this.mostrarError(this.i18n.t('admin.brands.loadError')),
    });
  }

  private mostrarExito(mensaje: string): void {
    this.mensajeTipo.set('success');
    this.mensaje.set(mensaje);
  }

  private mostrarError(mensaje: string): void {
    this.mensajeTipo.set('error');
    this.mensaje.set(mensaje);
  }
}
