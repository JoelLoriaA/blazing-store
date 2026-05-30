import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Auth } from '../../services/auth';

interface LoginForm {
  usuario: FormControl<string>;
  password: FormControl<string>;
  recordarSesion: FormControl<boolean>;
}

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly loginForm = new FormGroup<LoginForm>({
    usuario: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    recordarSesion: new FormControl(false, { nonNullable: true }),
  });

  protected readonly mensajeMock = signal('');
  protected readonly esAccesoAdmin = signal(this.route.snapshot.queryParamMap.get('acceso') === 'admin');

  protected enviarLogin(): void {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      this.mensajeMock.set('Completa usuario y contrasena para continuar.');
      return;
    }

    const { usuario, password, recordarSesion } = this.loginForm.getRawValue();
    const loginExitoso = this.auth.iniciarSesionAdmin(usuario, password, recordarSesion);

    if (!loginExitoso) {
      this.mensajeMock.set('Credenciales temporales invalidas. Usa admin / 123.');
      return;
    }

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/admin';

    this.mensajeMock.set('Acceso admin temporal aprobado.');
    void this.router.navigateByUrl(returnUrl);
  }
}
