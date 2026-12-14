import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { I18nService } from '../../../core/i18n/i18n.service';
import { Categoria } from '../../../core/models/categoria.model';
import { AdminService } from '../../../services/admin';

@Component({
  selector: 'app-admin-categorias',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-categorias.html',
  styleUrl: './admin-categorias.css',
})
export class AdminCategorias {
  private readonly adminService = inject(AdminService);
  protected readonly i18n = inject(I18nService);

  protected readonly categorias = signal<Categoria[]>([]);
  protected readonly seleccionada = signal<Categoria | null>(null);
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

  protected editar(categoria: Categoria): void {
    this.seleccionada.set(categoria);
    this.form.patchValue(categoria);
  }

  protected nueva(): void {
    this.seleccionada.set(null);
    this.form.reset({ nombre: '', descripcion: '', activo: true });
  }

  protected guardar(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.mostrarError(this.i18n.t('admin.categories.nameRequired'));
      return;
    }

    const seleccionada = this.seleccionada();
    this.adminService.guardarCategoria(this.form.getRawValue(), seleccionada?.idCategoria).subscribe({
      next: (categorias) => {
        this.categorias.set(categorias);
        this.nueva();
        this.mostrarExito(this.i18n.t('admin.categories.saved'));
      },
      error: () => this.mostrarError(this.i18n.t('admin.categories.saveError')),
    });
  }

  protected eliminar(categoria: Categoria): void {
    this.adminService.eliminarCategoria(categoria.idCategoria).subscribe({
      next: (categorias) => {
        this.categorias.set(categorias);
        this.mostrarExito(this.i18n.t('admin.categories.deleted'));
      },
      error: () => this.mostrarError(this.i18n.t('admin.categories.deleteError')),
    });
  }

  private cargar(): void {
    this.adminService.listarCategorias().subscribe({
      next: (categorias) => this.categorias.set(categorias),
      error: () => this.mostrarError(this.i18n.t('admin.categories.loadError')),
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
