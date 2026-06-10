import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AdminItemDto, AdminProducto, AdminProductoDto, AdminProductoItem, AdminService, AdminCatalogos } from '../../../services/admin';

@Component({
  selector: 'app-admin-productos',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-productos.html',
  styleUrl: './admin-productos.css',
})
export class AdminProductos {
  private readonly adminService = inject(AdminService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly productos = signal<AdminProducto[]>([]);
  protected readonly catalogos = signal<AdminCatalogos | null>(null);
  protected readonly seleccionado = signal<AdminProducto | null>(null);
  protected readonly itemSeleccionado = signal<AdminProductoItem | null>(null);
  protected readonly cargando = signal(true);
  protected readonly guardando = signal(false);
  protected readonly mensaje = signal('');
  protected readonly mensajeTipo = signal<'success' | 'error' | ''>('');

  protected readonly filtrosForm = new FormGroup({
    nombre: new FormControl('', { nonNullable: true }),
    idCategoria: new FormControl<number | null>(null),
    idMarca: new FormControl<number | null>(null),
    idTalla: new FormControl<number | null>(null),
    idColor: new FormControl<number | null>(null),
  });

  protected readonly productoForm = new FormGroup({
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    descripcion: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    temporada: new FormControl('', { nonNullable: true }),
    precioBase: new FormControl(0, { nonNullable: true, validators: [Validators.min(0)] }),
    aplicaImpuesto: new FormControl(true, { nonNullable: true }),
    idMarca: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idCondicion: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idGenero: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idCategoria: new FormControl<number | null>(null, { validators: [Validators.required] }),
  });

  protected readonly imagenForm = new FormGroup({
    urlImagen: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    principal: new FormControl(true, { nonNullable: true }),
  });

  protected readonly itemForm = new FormGroup({
    idTalla: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idColor: new FormControl<number | null>(null, { validators: [Validators.required] }),
    sku: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    precioVenta: new FormControl(0, { nonNullable: true, validators: [Validators.min(1)] }),
    costoCompra: new FormControl(0, { nonNullable: true }),
    stock: new FormControl(0, { nonNullable: true, validators: [Validators.min(0)] }),
    autenticado: new FormControl(false, { nonNullable: true }),
  });

  protected readonly totalStock = computed(() =>
    this.productos().reduce((total, producto) => total + producto.stockTotal, 0)
  );

  constructor() {
    this.cargarCatalogos();
    this.buscar();

    this.productoForm.controls.precioBase.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(precioBase => {
        if (precioBase > 0 && this.itemForm.controls.precioVenta.value === 0) {
          this.itemForm.controls.precioVenta.setValue(precioBase);
        }
      });
  }

  protected buscar(): void {
    const filtros = this.filtrosForm.getRawValue();
    this.cargando.set(true);
    this.adminService.buscarProductos(filtros).subscribe({
      next: (productos) => {
        this.productos.set(productos);
        this.cargando.set(false);
      },
      error: () => {
        this.mostrarError('No pudimos cargar productos administrativos.');
        this.cargando.set(false);
      },
    });
  }

  protected editar(producto: AdminProducto): void {
    this.seleccionado.set(producto);
    this.productoForm.patchValue({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      temporada: producto.temporada,
      precioBase: producto.precioBase,
      aplicaImpuesto: producto.aplicaImpuesto,
      idMarca: producto.marca.idMarca,
      idCondicion: producto.condicion?.idCondicion ?? null,
      idGenero: producto.genero?.idGenero ?? null,
      idCategoria: producto.categorias[0]?.idCategoria ?? null,
    });
  }

  protected nuevoProducto(): void {
    this.seleccionado.set(null);
    this.itemSeleccionado.set(null);
    this.productoForm.reset({
      nombre: '',
      descripcion: '',
      temporada: '',
      precioBase: 0,
      aplicaImpuesto: true,
      idMarca: null,
      idCondicion: null,
      idGenero: null,
      idCategoria: null,
    });
  }

  protected guardarProducto(): void {
    this.productoForm.markAllAsTouched();
    if (this.productoForm.invalid) {
      this.mostrarError('Complete los campos obligatorios del producto.');
      return;
    }

    const form = this.productoForm.getRawValue();
    const dto: AdminProductoDto = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      temporada: form.temporada,
      precioBase: form.precioBase,
      aplicaImpuesto: form.aplicaImpuesto,
      idMarca: Number(form.idMarca),
      idCondicion: Number(form.idCondicion),
      idGenero: Number(form.idGenero),
      idCategorias: [Number(form.idCategoria)],
    };

    this.guardando.set(true);
    const seleccionado = this.seleccionado();
    const request = seleccionado
      ? this.adminService.actualizarProducto(seleccionado.idProducto, dto)
      : this.adminService.crearProducto(dto);

    request.subscribe({
      next: (productos) => this.actualizarLista(productos, 'Producto guardado.', form.nombre),
      error: () => this.finalizarError('No pudimos guardar el producto.'),
    });
  }

  protected eliminarProducto(producto: AdminProducto): void {
    this.guardando.set(true);
    this.adminService.eliminarProducto(producto.idProducto).subscribe({
      next: (productos) => this.actualizarLista(productos, 'Producto eliminado exitosamente.'),
      error: () => this.finalizarError('No pudimos eliminar el producto.'),
    });
  }

  protected guardarImagen(): void {
    const producto = this.seleccionado();
    this.imagenForm.markAllAsTouched();
    if (!producto || this.imagenForm.invalid) {
      this.mostrarError('Seleccione un producto y escriba la URL de imagen.');
      return;
    }

    this.guardando.set(true);
    this.adminService.agregarImagen(producto.idProducto, this.imagenForm.getRawValue()).subscribe({
      next: (productos) => this.actualizarLista(productos, 'Imagen agregada.'),
      error: () => this.finalizarError('No pudimos agregar la imagen.'),
    });
  }

  protected guardarItem(): void {
    const producto = this.seleccionado();
    this.itemForm.markAllAsTouched();
    if (!producto || this.itemForm.invalid) {
      this.mostrarError('Seleccione un producto y complete el SKU.');
      return;
    }

    const form = this.itemForm.getRawValue();
    const dto: AdminItemDto = {
      idProducto: producto.idProducto,
      idTalla: Number(form.idTalla),
      idColor: Number(form.idColor),
      idEstadoProductoItem: 1,
      sku: form.sku,
      precioVenta: form.precioVenta,
      costoCompra: form.costoCompra,
      stock: form.stock,
      autenticado: form.autenticado,
    };

    this.guardando.set(true);
    const itemSeleccionado = this.itemSeleccionado();
    const request = itemSeleccionado
      ? this.adminService.actualizarItem(itemSeleccionado.idProductoItem, dto)
      : this.adminService.crearItem(dto);

    request.subscribe({
      next: (productos) => this.actualizarLista(productos, 'SKU guardado.'),
      error: () => this.finalizarError('No pudimos guardar el SKU.'),
    });
  }

  protected generarSku(): void {
    const producto = this.seleccionado();
    const catalogos = this.catalogos();
    const idTalla = this.itemForm.controls.idTalla.value;
    const idColor = this.itemForm.controls.idColor.value;
    const talla = catalogos?.tallas.find(item => item.idTalla === idTalla);
    const color = catalogos?.colores.find(item => item.idColor === idColor);

    if (!producto || !talla || !color) {
      this.mostrarError('Seleccione un producto, talla y color para generar el SKU.');
      return;
    }

    const sku = [
      this.abreviarSku(producto.nombre),
      this.abreviarSku(producto.marca.nombre),
      this.slugSku(talla.nombre),
      this.slugSku(color.nombre),
    ].filter(Boolean).join('-');

    this.itemForm.controls.sku.setValue(sku);
  }

  protected editarItem(item: AdminProductoItem): void {
    this.itemSeleccionado.set(item);
    this.itemForm.patchValue({
      idTalla: item.talla.idTalla,
      idColor: item.color.idColor,
      sku: item.sku,
      precioVenta: item.precioVenta,
      costoCompra: item.costoCompra,
      stock: item.stock,
      autenticado: item.autenticado,
    });
  }

  protected imagenProducto(producto: AdminProducto): string {
    return producto.imagenPrincipal || 'https://placehold.co/120x120/F5F3EF/111111?text=Blazing';
  }

  private cargarCatalogos(): void {
    this.adminService.cargarCatalogos().subscribe({
      next: (catalogos) => this.catalogos.set(catalogos),
      error: () => this.mostrarError('No pudimos cargar catalogos administrativos.'),
    });
  }

  private actualizarLista(productos: AdminProducto[], mensaje: string, nombrePreferido?: string): void {
    this.productos.set(productos);
    const actual = this.seleccionado();
    if (actual) {
      this.seleccionado.set(productos.find(producto => producto.idProducto === actual.idProducto) ?? null);
    } else if (nombrePreferido) {
      const nombreNormalizado = this.normalizarSku(nombrePreferido);
      const porNombre = productos.find(producto => this.normalizarSku(producto.nombre) === nombreNormalizado);
      const porIdMayor = productos.reduce<AdminProducto | null>(
        (max, p) => !max || p.idProducto > max.idProducto ? p : max, null
      );
      const creado = porNombre ?? porIdMayor;
      if (creado) {
        this.seleccionado.set(creado);
        this.productoForm.patchValue({
          nombre: creado.nombre,
          descripcion: creado.descripcion,
          temporada: creado.temporada,
          precioBase: creado.precioBase,
          aplicaImpuesto: creado.aplicaImpuesto,
          idMarca: creado.marca.idMarca,
          idCondicion: creado.condicion?.idCondicion ?? null,
          idGenero: creado.genero?.idGenero ?? null,
          idCategoria: creado.categorias[0]?.idCategoria ?? null,
        });
      }
    }
    this.guardando.set(false);
    this.mostrarExito(mensaje);
  }

  private finalizarError(mensaje: string): void {
    this.guardando.set(false);
    this.mostrarError(mensaje);
  }

  private mostrarExito(mensaje: string): void {
    this.mensajeTipo.set('success');
    this.mensaje.set(mensaje);
  }

  private mostrarError(mensaje: string): void {
    this.mensajeTipo.set('error');
    this.mensaje.set(mensaje);
  }

  private abreviarSku(valor: string): string {
    return this.slugSku(valor).split('-')[0]?.slice(0, 3) ?? '';
  }

  private slugSku(valor: string): string {
    return this.normalizarSku(valor)
      .replace(/[^A-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private normalizarSku(valor: string): string {
    return valor
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .trim();
  }
}
