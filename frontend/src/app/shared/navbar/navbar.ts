import { Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { Auth } from '../../services/auth';
import { CarritoService } from '../../services/carrito';
import { Idioma, I18nService } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  private readonly auth = inject(Auth);
  private readonly carritoService = inject(CarritoService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly i18n = inject(I18nService);

  readonly adminAutenticado = this.auth.adminAutenticado;
  readonly clienteAutenticado = this.auth.clienteAutenticado;
  readonly nombreSesion = this.auth.nombreSesion;
  readonly cantidadCarrito = computed(() => this.carritoService.carrito().items.length);
  readonly idiomaActual = this.i18n.idioma;

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((event) => {
        const url = event.urlAfterRedirects.split('?')[0];

        if (this.auth.estaAutenticadoComoAdmin() && !url.startsWith('/admin')) {
          this.auth.cerrarSesionAdmin();
          this.carritoService.limpiarCarrito();
        }
      });
  }

  cerrarSesion(): void {
    this.auth.cerrarSesion();
    this.carritoService.limpiarCarrito();
    void this.router.navigateByUrl('/catalogo');
  }

  protected cambiarIdioma(idioma: Idioma): void {
    this.i18n.cambiarIdioma(idioma);
  }
}
