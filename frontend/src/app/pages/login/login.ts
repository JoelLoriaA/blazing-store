import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Auth } from '../../services/auth';

interface LoginForm {
  correo: FormControl<string>;
  password: FormControl<string>;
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
    correo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  protected readonly mensajeMock = signal('');
  protected readonly esAccesoAdmin = signal(this.route.snapshot.queryParamMap.get('acceso') === 'admin');
  protected readonly tituloLogin = this.esAccesoAdmin() ? 'Acceso admin' : 'Acceso cliente';
  protected readonly textoLogin = this.esAccesoAdmin()
    ? 'Entrada interna para administrar productos, categorias e inventario.'
    : 'Entra con tu correo para continuar compras, checkout y futuras direcciones.';

  protected enviarLogin(): void {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      this.mensajeMock.set('Completa usuario y contrasena para continuar.');
      return;
    }

    const { correo, password } = this.loginForm.getRawValue();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/admin';

    if (!this.esAccesoAdmin()) {
      this.auth.iniciarSesionCliente(correo, password).subscribe({
        next: (usuario) => {
          this.mensajeMock.set(`Hola ${usuario.nombre}, bienvenido.`);
          void this.router.navigateByUrl('/catalogo');
        },
        error: () => this.mensajeMock.set('No pudimos iniciar sesion con esas credenciales.'),
      });
      return;
    }

    this.auth.iniciarSesionAdmin(correo, password).subscribe({
      next: (usuario) => {
        this.mensajeMock.set(`Hola ${usuario.nombre}, acceso aprobado.`);
        void this.router.navigateByUrl(returnUrl);
      },
      error: () => this.mensajeMock.set('Credenciales admin invalidas o sin permisos.'),
    });
  }
}
