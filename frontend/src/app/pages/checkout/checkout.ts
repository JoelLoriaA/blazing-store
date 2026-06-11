import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CarritoItem } from '../../core/models/carrito-item.model';
import { Direccion } from '../../core/models/direccion.model';
import { Orden } from '../../core/models/orden.model';
import { CarritoResumen, CarritoService } from '../../services/carrito';
import { DireccionDto, DireccionService } from '../../services/direccion';

interface CheckoutForm {
  idDireccion: FormControl<number | null>;
}

interface DireccionForm {
  provincia: FormControl<string>;
  canton: FormControl<string>;
  distrito: FormControl<string>;
  detalle: FormControl<string>;
  principal: FormControl<boolean>;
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
  private readonly direccionService = inject(DireccionService);

  protected readonly checkoutForm = new FormGroup<CheckoutForm>({
    idDireccion: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  protected readonly direccionForm = new FormGroup<DireccionForm>({
    provincia: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    canton: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    distrito: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    detalle: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    principal: new FormControl(true, {
      nonNullable: true,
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
  protected readonly cargandoDirecciones = signal(true);
  protected readonly procesando = signal(false);
  protected readonly guardandoDireccion = signal(false);
  protected readonly mensaje = signal('');
  protected readonly mensajeDireccion = signal('');
  protected readonly direcciones = signal<Direccion[]>([]);
  protected readonly ordenResultado = signal<Partial<Orden> | null>(null);

  protected readonly items = computed(() => this.carrito().items);
  protected readonly hayItems = computed(() => this.items().length > 0);
  protected readonly hayDirecciones = computed(() => this.direcciones().length > 0);
  protected readonly mostrarFormDireccion = signal(false);
  protected readonly totalConEnvio = computed(() => {
    const c = this.carrito();
    return c.subtotal + c.impuesto + c.costoEnvio;
  });

  constructor() {
    this.cargarCarrito();
    this.cargarDirecciones();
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

  protected crearDireccion(): void {
    this.direccionForm.markAllAsTouched();
    this.mensajeDireccion.set('');

    if (this.direccionForm.invalid) {
      this.mensajeDireccion.set('Completa la direccion de envio.');
      return;
    }

    const dto = this.direccionForm.getRawValue();
    this.guardandoDireccion.set(true);

    this.direccionService.agregarDireccion(dto).subscribe({
      next: (direcciones) => {
        this.direcciones.set(direcciones);
        this.seleccionarDireccionPreferida(direcciones, dto);
        this.guardandoDireccion.set(false);
        this.mostrarFormDireccion.set(false);
        this.mensajeDireccion.set('Direccion guardada.');
        this.direccionForm.reset({
          provincia: '',
          canton: '',
          distrito: '',
          detalle: '',
          principal: true,
        });
      },
      error: (error: HttpErrorResponse) => {
        console.error(error.status, error.statusText, error.error);
        this.guardandoDireccion.set(false);
        this.mensajeDireccion.set('No pudimos guardar la direccion. Revisa los datos e intenta de nuevo.');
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
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
        this.mensaje.set('No pudimos cargar el carrito para checkout.');
      },
    });
  }

  private cargarDirecciones(): void {
    this.cargandoDirecciones.set(true);

    this.direccionService.listarDirecciones().subscribe({
      next: (direcciones) => {
        this.direcciones.set(direcciones);
        this.seleccionarDireccionPreferida(direcciones);
        this.cargandoDirecciones.set(false);
      },
      error: (error: HttpErrorResponse) => {
        console.error(error.status, error.statusText, error.error);
        this.cargandoDirecciones.set(false);
        this.mensajeDireccion.set('No pudimos cargar las direcciones registradas.');
      },
    });
  }

  private seleccionarDireccionPreferida(direcciones: Direccion[], dto?: DireccionDto): void {
    const direccionCreada = dto
      ? [...direcciones].reverse().find(direccion =>
        direccion.provincia === dto.provincia &&
        direccion.canton === dto.canton &&
        direccion.distrito === dto.distrito &&
        direccion.detalle === dto.detalle
      )
      : undefined;
    const direccionPrincipal = direcciones.find(direccion => direccion.principal);
    const direccionSeleccionada = direccionCreada ?? direccionPrincipal ?? direcciones[0];

    this.checkoutForm.controls.idDireccion.setValue(direccionSeleccionada?.idDireccion ?? null);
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
