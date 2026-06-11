import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, startWith, switchMap } from 'rxjs';

import { ProductoItem } from '../../core/models/producto-item.model';
import { Producto } from '../../core/models/producto.model';
import { Auth } from '../../services/auth';
import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

interface SeleccionVariante {
  talla: FormControl<string>;
  color: FormControl<string>;
}

interface SeleccionVarianteValores {
  talla: string;
  color: string;
}

interface LoginRapidoForm {
  correo: FormControl<string>;
  password: FormControl<string>;
}

@Component({
  selector: 'app-producto-detalle',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductoDetalle {
  private readonly route = inject(ActivatedRoute);
  private readonly auth = inject(Auth);
  private readonly carritoService = inject(CarritoService);
  private readonly productoService = inject(ProductoService);
  protected readonly esVistaAdmin = this.route.snapshot.data['adminPreview'] === true;

  protected readonly seleccionForm = new FormGroup<SeleccionVariante>({
    talla: new FormControl('', { nonNullable: true }),
    color: new FormControl('', { nonNullable: true }),
  });

  protected readonly loginRapidoForm = new FormGroup<LoginRapidoForm>({
    correo: new FormControl('', { nonNullable: true }),
    password: new FormControl('', { nonNullable: true }),
  });

  protected readonly mensajeCarrito = signal('');
  protected readonly mensajeLogin = signal('');
  protected readonly mostrarLoginDialog = signal(false);
  protected readonly imagenPrincipalConError = signal(false);
  protected readonly imagenesConError = signal<Set<number>>(new Set());

  protected readonly producto = toSignal(
    this.route.paramMap.pipe(
      map(paramMap => Number(paramMap.get('id'))),
      switchMap(id => this.productoService.obtenerProductoPorId(id)),
      startWith(null as Producto | null | undefined)
    ),
    { initialValue: null }
  );

  private readonly seleccion = toSignal(
    this.seleccionForm.valueChanges.pipe(
      map(() => this.seleccionForm.getRawValue()),
      startWith(this.seleccionForm.getRawValue())
    ),
    { initialValue: this.seleccionForm.getRawValue() }
  );

  protected readonly imagenPrincipal = computed(() => {
    const producto = this.producto();

    if (!producto) {
      return undefined;
    }

    return producto.imagenes.find(imagen => imagen.principal) ?? producto.imagenes[0];
  });

  protected readonly imagenPrincipalVisible = computed(() => {
    const imagen = this.imagenPrincipal();

    if (!imagen?.url || this.imagenPrincipalConError()) {
      return undefined;
    }

    return imagen;
  });

  protected readonly tallasDisponibles = computed(() => {
    const producto = this.producto();

    if (!producto) {
      return [];
    }

    return this.obtenerOpcionesUnicas(producto.items.map(item => item.talla.nombre));
  });

  protected readonly coloresDisponibles = computed(() => {
    const producto = this.producto();
    const seleccion = this.seleccion();

    if (!producto) {
      return [];
    }

    const items = seleccion.talla
      ? producto.items.filter(item => item.talla.nombre === seleccion.talla)
      : producto.items;

    return this.obtenerOpcionesUnicas(items.map(item => item.color.nombre));
  });

  protected readonly varianteSeleccionada = computed<ProductoItem | undefined>(() => {
    const producto = this.producto();
    const seleccion = this.seleccion();

    if (!producto || !seleccion.talla || !seleccion.color) {
      return undefined;
    }

    return producto.items.find(item =>
      item.talla.nombre === seleccion.talla &&
      item.color.nombre === seleccion.color
    );
  });

  protected readonly precioVariante = computed<number | undefined>(() => {
    const variante = this.varianteSeleccionada();
    if (!variante) return undefined;
    const producto = this.producto();
    if (!producto?.tieneImpuesto) return variante.precio;
    const tasa = this.productoService.tasaImpuesto();
    return variante.precio * (1 + tasa);
  });

  protected readonly botonCarritoDeshabilitado = computed(() => {
    const variante = this.varianteSeleccionada();

    return !variante || variante.stock <= 0;
  });

  protected readonly textoStock = computed(() => {
    const variante = this.varianteSeleccionada();

    if (!variante) {
      return 'Selecciona talla y color';
    }

    if (variante.stock <= 0) {
      return 'Agotado';
    }

    return variante.stock === 1 ? '1 disponible' : `${variante.stock} disponibles`;
  });

  protected formatoPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CR', {
      style: 'currency',
      currency: 'CRC',
      maximumFractionDigits: 0,
    }).format(precio);
  }

  protected agregarAlCarrito(): void {
    const variante = this.varianteSeleccionada();

    if (!variante || variante.stock <= 0) {
      return;
    }

    if (!this.auth.clienteAutenticado()) {
      this.mostrarLoginDialog.set(true);
      this.mensajeLogin.set('Inicia sesion para agregar productos al carrito.');
      return;
    }

    this.carritoService.agregarItem(variante.idProductoItem, 1).subscribe({
      next: () => {
        this.mensajeCarrito.set(`${variante.sku} agregado al carrito`);
        window.setTimeout(() => this.mensajeCarrito.set(''), 2600);
      },
      error: () => this.mensajeCarrito.set('No pudimos agregar el producto al carrito.'),
    });
  }

  protected iniciarSesionRapida(): void {
    const { correo, password } = this.loginRapidoForm.getRawValue();

    if (!correo.trim() || !password) {
      this.mensajeLogin.set('Ingresa correo y contrasena para continuar.');
      return;
    }

    this.auth.iniciarSesionCliente(correo, password).subscribe({
      next: () => {
        this.mostrarLoginDialog.set(false);
        this.mensajeLogin.set('');
        this.agregarAlCarrito();
      },
      error: () => this.mensajeLogin.set('No pudimos iniciar sesion con esas credenciales.'),
    });
  }

  protected cerrarLoginDialog(): void {
    this.mostrarLoginDialog.set(false);
    this.mensajeLogin.set('');
  }

  protected ocultarImagenPrincipalRota(): void {
    this.imagenPrincipalConError.set(true);
  }

  protected imagenMiniaturaVisible(idImagen: number): boolean {
    return !this.imagenesConError().has(idImagen);
  }

  protected ocultarImagenMiniaturaRota(idImagen: number): void {
    this.imagenesConError.update(ids => new Set(ids).add(idImagen));
  }

  private obtenerOpcionesUnicas(opciones: string[]): string[] {
    return Array.from(new Set(opciones)).sort((a, b) => a.localeCompare(b));
  }
}
