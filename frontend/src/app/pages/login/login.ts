import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { I18nService } from '../../core/i18n/i18n.service';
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
  protected readonly i18n = inject(I18nService);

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

  protected enviarLogin(): void {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      this.mensajeMock.set(this.i18n.t('login.validation'));
      return;
    }

    const { correo, password } = this.loginForm.getRawValue();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/admin';

    if (!this.esAccesoAdmin()) {
      this.auth.iniciarSesionCliente(correo, password).subscribe({
        next: (usuario) => {
          this.mensajeMock.set(this.i18n.t('login.success.customer', { name: usuario.nombre }));
          void this.router.navigateByUrl('/catalogo');
        },
        error: () => this.mensajeMock.set(this.i18n.t('login.error.customer')),
      });
      return;
    }

    this.auth.iniciarSesionAdmin(correo, password).subscribe({
      next: (usuario) => {
        this.mensajeMock.set(this.i18n.t('login.success.admin', { name: usuario.nombre }));
        void this.router.navigateByUrl(returnUrl);
      },
      error: () => this.mensajeMock.set(this.i18n.t('login.error.admin')),
    });
  }
}
