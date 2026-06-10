import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CarritoItem } from '../../core/models/carrito-item.model';
import { Direccion } from '../../core/models/direccion.model';
import { Orden } from '../../core/models/orden.model';
import { CarritoResumen, CarritoService } from '../../services/carrito';

interface CheckoutForm {
  idDireccion: FormControl<number | null>;
}

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checkout {
  private readonly carritoService = inject(CarritoService);

  protected readonly checkoutForm = new FormGroup<CheckoutForm>({
    idDireccion: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  protected readonly carrito = signal<CarritoResumen>({
    items: [],
    direcciones: [],
    subtotal: 0,
    impuesto: 0,
    costoEnvio: 0,
    total: 0,
  });
  protected readonly cargando = signal(true);
  protected readonly procesando = signal(false);
  protected readonly mensaje = signal('');
  protected readonly ordenResultado = signal<Partial<Orden> | null>(null);

  protected readonly items = computed(() => this.carrito().items);
  protected readonly hayItems = computed(() => this.items().length > 0);
  protected readonly direcciones = computed(() => this.carrito().direcciones);
  protected readonly hayDirecciones = computed(() => this.direcciones().length > 0);

  constructor() {
    this.cargarCarrito();
  }

  protected confirmarCompra(): void {
    this.checkoutForm.markAllAsTouched();
    this.mensaje.set('');

    if (this.checkoutForm.invalid) {
      this.mensaje.set('Ingresa el id de una direccion de envio registrada.');
      return;
    }

    const idDireccion = this.checkoutForm.controls.idDireccion.value;

    if (!idDireccion) {
      this.mensaje.set('Ingresa el id de una direccion de envio registrada.');
      return;
    }

    this.procesando.set(true);

    this.carritoService.checkout(idDireccion).subscribe({
      next: (orden) => {
        this.ordenResultado.set(orden);
        this.procesando.set(false);
        this.mensaje.set('Compra registrada correctamente.');
        this.carritoService.limpiarCarrito();
      },
      error: (error: HttpErrorResponse) => {
        console.error(error.status, error.statusText, error.error);
        this.procesando.set(false);
        this.mensaje.set('No pudimos registrar la compra. Verifique que la direccion exista y que el carrito tenga productos.');
      },
    });
  }

  protected nombreItem(item: CarritoItem): string {
    return item.nombreProducto || `Producto item #${item.productoItem.idProductoItem}`;
  }

  protected formatoPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      maximumFractionDigits: 0,
    }).format(precio);
  }

  private cargarCarrito(): void {
    this.carritoService.obtenerCarrito().subscribe({
      next: (carrito) => {
        this.carrito.set(carrito);
        const direccionPrincipal = carrito.direcciones.find(direccion => direccion.principal) ?? carrito.direcciones[0];

        if (direccionPrincipal) {
          this.checkoutForm.controls.idDireccion.setValue(direccionPrincipal.idDireccion);
        }

        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.mensaje.set('No pudimos cargar el carrito para checkout.');
      },
    });
  }

  protected textoDireccion(direccion: Direccion): string {
    return [
      direccion.detalle,
      direccion.distrito,
      direccion.canton,
      direccion.provincia,
    ].filter(Boolean).join(', ');
  }
}
