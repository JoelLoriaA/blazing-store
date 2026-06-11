import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { I18nService } from '../../core/i18n/i18n.service';
import { Auth } from '../../services/auth';

interface RegistroForm {
  nombre: FormControl<string>;
  correo: FormControl<string>;
  cedula: FormControl<string>;
  telefono: FormControl<string>;
  password: FormControl<string>;
  confirmarPassword: FormControl<string>;
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Registro {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  protected readonly i18n = inject(I18nService);

  readonly mensaje = signal('');

  readonly registroForm = new FormGroup<RegistroForm>({
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    correo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    cedula: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    telefono: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    confirmarPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  crearCuenta(): void {
    this.registroForm.markAllAsTouched();

    if (this.registroForm.invalid) {
      this.mensaje.set(this.i18n.t('register.validation'));
      return;
    }

    const { nombre, correo, cedula, telefono, password, confirmarPassword } = this.registroForm.getRawValue();

    if (password !== confirmarPassword) {
      this.mensaje.set(this.i18n.t('register.passwordMismatch'));
      return;
    }

    this.auth.registrarClienteEIniciarSesion({
      nombre,
      correo,
      cedula,
      telefono,
      password,
    }).subscribe({
      next: (usuario) => {
        this.mensaje.set(this.i18n.t('register.success', { name: usuario.nombre }));
        void this.router.navigateByUrl('/catalogo');
      },
      error: () => this.mensaje.set(this.i18n.t('register.error')),
    });
  }
}
