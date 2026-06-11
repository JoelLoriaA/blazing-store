import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { map, Observable, of, switchMap } from 'rxjs';

import { I18nService } from '../../../core/i18n/i18n.service';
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
  protected readonly i18n = inject(I18nService);

  protected readonly productos = signal<AdminProducto[]>([]);
  protected readonly catalogos = signal<AdminCatalogos | null>(null);
  protected readonly seleccionado = signal<AdminProducto | null>(null);
  protected readonly itemSeleccionado = signal<AdminProductoItem | null>(null);
  protected readonly categoriasSeleccionadas = signal<number[]>([]);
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
    precioBase: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(1)] }),
    aplicaImpuesto: new FormControl(true, { nonNullable: true }),
    idMarca: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idCondicion: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idGenero: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idCategorias: new FormControl<number[]>([], { nonNullable: true, validators: [Validators.required] }),
  });

  protected readonly imagenForm = new FormGroup({
    urlImagen: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    principal: new FormControl(true, { nonNullable: true }),
  });

  protected readonly itemForm = new FormGroup({
    idTalla: new FormControl<number | null>(null, { validators: [Validators.required] }),
    idColor: new FormControl<number | null>(null, { validators: [Validators.required] }),
    sku: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    precioVenta: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(1)] }),
    costoCompra: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(0)] }),
    stock: new FormControl<number | null>(null, { validators: [Validators.required, Validators.min(0)] }),
    autenticado: new FormControl(false, { nonNullable: true }),
  });

  protected readonly totalStock = computed(() =>
    this.productos().reduce((total, producto) => total + producto.stockTotal, 0)
  );

  protected readonly tallasFiltradas = computed(() => {
    const tallas = this.catalogos()?.tallas ?? [];
    const tipoEsperado = this.tipoTallaEsperado();
    if (!tipoEsperado) {
      return tallas;
    }

    return tallas.filter(talla => this.normalizarSku(talla.tipoTalla ?? talla.descripcion) === tipoEsperado);
  });

  constructor() {
    this.cargarCatalogos();
    this.buscar();

    this.productoForm.controls.precioBase.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(precioBase => {
        if (precioBase && precioBase > 0) {
          this.itemForm.controls.precioVenta.setValue(precioBase);
        }
      });

    this.productoForm.controls.nombre.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.autoGenerarSkuIfPossible(true));

    this.productoForm.controls.idMarca.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.autoGenerarSkuIfPossible(true));

    this.productoForm.controls.idCategorias.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(ids => {
        this.categoriasSeleccionadas.set(ids);
        this.validarTallaSeleccionada();
      });

    this.itemForm.controls.idTalla.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.autoGenerarSkuIfPossible(true));

    this.itemForm.controls.idColor.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.autoGenerarSkuIfPossible(true));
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
        this.mostrarError(this.i18n.t('admin.products.error.load'));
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
      idCategorias: producto.categorias.map(categoria => categoria.idCategoria),
    });
    this.categoriasSeleccionadas.set(producto.categorias.map(categoria => categoria.idCategoria));
  }

  protected nuevoProducto(): void {
    this.seleccionado.set(null);
    this.itemSeleccionado.set(null);
    this.productoForm.reset({
      nombre: '',
      descripcion: '',
      temporada: '',
      precioBase: null,
      aplicaImpuesto: true,
      idMarca: null,
      idCondicion: null,
      idGenero: null,
      idCategorias: [],
    });
    this.categoriasSeleccionadas.set([]);
    this.imagenForm.reset({ urlImagen: '', principal: true });
    this.itemForm.reset({
      idTalla: null,
      idColor: null,
      sku: '',
      precioVenta: null,
      costoCompra: null,
      stock: null,
      autenticado: false,
    });
  }

  protected guardarProducto(): void {
    this.productoForm.markAllAsTouched();
    if (this.productoForm.invalid) {
      this.mostrarError(this.i18n.t('admin.products.error.productRequired'));
      return;
    }

    const form = this.productoForm.getRawValue();
    const dto = this.crearProductoDto();

    this.guardando.set(true);
    const seleccionado = this.seleccionado();
    const request = seleccionado
      ? this.adminService.actualizarProducto(seleccionado.idProducto, dto)
      : this.adminService.crearProducto(dto);

    request.subscribe({
      next: (productos) => this.actualizarLista(productos, this.i18n.t('admin.products.success.saved'), form.nombre),
      error: () => this.finalizarError(this.i18n.t('admin.products.error.save')),
    });
  }

  protected eliminarProducto(producto: AdminProducto): void {
    this.guardando.set(true);
    this.adminService.eliminarProducto(producto.idProducto).subscribe({
      next: (productos) => this.actualizarLista(productos, this.i18n.t('admin.products.success.deleted')),
      error: () => this.finalizarError(this.i18n.t('admin.products.error.delete')),
    });
  }

  protected eliminarImagen(idImagen: number): void {
    this.guardando.set(true);
    this.adminService.eliminarImagen(idImagen).subscribe({
      next: (productos) => this.actualizarLista(productos, this.i18n.t('admin.products.success.imageDeleted')),
      error: () => this.finalizarError(this.i18n.t('admin.products.error.imageDelete')),
    });
  }

  protected guardarImagen(): void {
    this.imagenForm.markAllAsTouched();
    if (this.imagenForm.invalid) {
      this.mostrarError(this.i18n.t('admin.products.error.imageUrl'));
      return;
    }
    if (!this.seleccionado() && this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      this.mostrarError(this.i18n.t('admin.products.error.detailsFirst'));
      return;
    }

    this.guardando.set(true);
    this.obtenerProductoParaDetalles().pipe(
      switchMap((producto) => this.adminService.agregarImagen(producto.idProducto, this.imagenForm.getRawValue()))
    ).subscribe({
      next: (productos) => this.actualizarLista(productos, this.i18n.t('admin.products.success.imageAdded')),
      error: () => this.finalizarError(this.i18n.t('admin.products.error.imageAdd')),
    });
  }

  protected guardarProductoCompleto(): void {
    this.productoForm.markAllAsTouched();
    this.prepararItemAntesDeGuardar();

    if (this.productoForm.invalid) {
      this.mostrarError(this.i18n.t('admin.products.error.required'));
      return;
    }

    const requiereSku = !this.seleccionado() || Boolean(this.itemSeleccionado()) || this.itemTieneDatos();
    if (requiereSku) {
      this.itemForm.markAllAsTouched();
      if (this.itemForm.invalid) {
        this.mostrarError(this.i18n.t('admin.products.error.skuRequired'));
        return;
      }
    }

    this.guardando.set(true);
    this.guardarProductoBase().pipe(
      switchMap(producto => this.guardarImagenSiCorresponde(producto)),
      switchMap(producto => this.guardarItemSiCorresponde(producto, requiereSku)),
      switchMap(() => this.adminService.buscarProductos({}))
    ).subscribe({
      next: (productos) => this.actualizarLista(productos, this.i18n.t('admin.products.success.savedDetails'), this.productoForm.controls.nombre.value),
      error: () => this.finalizarError(this.i18n.t('admin.products.error.save')),
    });
  }

  protected guardarItem(): void {
    this.itemForm.markAllAsTouched();
    if (!this.itemForm.controls.sku.value) {
      this.generarSkuSilencioso();
    }
    const precioBase = this.productoForm.controls.precioBase.value;
    if (precioBase && precioBase > 0) {
      this.itemForm.controls.precioVenta.setValue(precioBase);
    }
    if (this.itemForm.invalid) {
      this.mostrarError(this.i18n.t('admin.products.error.skuRequiredShort'));
      return;
    }
    if (!this.seleccionado() && this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      this.mostrarError(this.i18n.t('admin.products.error.detailsFirst'));
      return;
    }

    this.guardando.set(true);
    const itemSeleccionado = this.itemSeleccionado();
    this.obtenerProductoParaDetalles().pipe(
      switchMap((producto) => {
        const dto = this.crearItemDto(producto);
        return itemSeleccionado
          ? this.adminService.actualizarItem(itemSeleccionado.idProductoItem, dto)
          : this.adminService.crearItem(dto);
      })
    ).subscribe({
      next: (productos) => this.actualizarLista(productos, this.i18n.t('admin.products.success.skuSaved')),
      error: () => this.finalizarError(this.i18n.t('admin.products.error.skuSave')),
    });
  }

  protected generarSku(): void {
    const sku = this.construirSku();
    if (!sku) {
      this.mostrarError(this.i18n.t('admin.products.error.skuGenerate'));
      return;
    }

    this.itemForm.controls.sku.setValue(sku);
  }

  protected categoriaSeleccionada(idCategoria: number): boolean {
    return this.categoriasSeleccionadas().includes(idCategoria);
  }

  protected alternarCategoria(idCategoria: number, seleccionado: boolean): void {
    const actuales = this.productoForm.controls.idCategorias.value;
    const siguientes = seleccionado
      ? Array.from(new Set([...actuales, idCategoria]))
      : actuales.filter(id => id !== idCategoria);

    this.productoForm.controls.idCategorias.setValue(siguientes);
    this.productoForm.controls.idCategorias.markAsTouched();
    this.categoriasSeleccionadas.set(siguientes);
  }

  private construirSku(): string {
    const catalogos = this.catalogos();
    const idTalla = this.itemForm.controls.idTalla.value;
    const idColor = this.itemForm.controls.idColor.value;
    const talla = catalogos?.tallas.find(item => item.idTalla === idTalla);
    const color = catalogos?.colores.find(item => item.idColor === idColor);

    // Obtener datos del producto: preferir producto seleccionado, sino usar formulario de producto
    const producto = this.seleccionado();
    const nombreProducto = producto?.nombre ?? this.productoForm.controls.nombre.value;
    const idMarcaForm = producto ? producto.marca.idMarca : this.productoForm.controls.idMarca.value;
    const marca = catalogos?.marcas.find(m => m.idMarca === Number(idMarcaForm));

    if (!nombreProducto || !marca || !talla || !color) {
      return '';
    }

    return [
      this.abreviarSku(nombreProducto),
      this.abreviarSku(marca.nombre),
      this.slugSku(talla.nombre),
      this.slugSku(color.nombre),
    ].filter(Boolean).join('-');
  }

  private autoGenerarSkuIfPossible(reemplazar = false): void {
    if (!reemplazar && this.itemForm.controls.sku.value) return;

    const idTalla = this.itemForm.controls.idTalla.value;
    const idColor = this.itemForm.controls.idColor.value;
    if (!idTalla || !idColor) return;

    this.generarSkuSilencioso();
  }

  private generarSkuSilencioso(): void {
    const sku = this.construirSku();
    if (sku) {
      this.itemForm.controls.sku.setValue(sku);
    }
  }

  private validarTallaSeleccionada(): void {
    const idTalla = this.itemForm.controls.idTalla.value;
    if (!idTalla) return;

    const tallaPermitida = this.tallasFiltradas().some(talla => talla.idTalla === idTalla);
    if (!tallaPermitida) {
      this.itemForm.controls.idTalla.setValue(null);
      this.itemForm.controls.sku.setValue('');
    }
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
      error: () => this.mostrarError(this.i18n.t('admin.products.error.catalogs')),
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
          idCategorias: creado.categorias.map(categoria => categoria.idCategoria),
        });
        this.categoriasSeleccionadas.set(creado.categorias.map(categoria => categoria.idCategoria));
      }
    }
    this.guardando.set(false);
    this.mostrarExito(mensaje);
  }

  private obtenerProductoParaDetalles(): Observable<AdminProducto> {
    const producto = this.seleccionado();
    if (producto) {
      return of(producto);
    }

    return this.adminService.crearProductoDetalle(this.crearProductoDto()).pipe(
      switchMap((productoCreado) => {
        this.seleccionado.set(productoCreado);
        this.productoForm.patchValue({
          nombre: productoCreado.nombre,
          descripcion: productoCreado.descripcion,
          temporada: productoCreado.temporada,
          precioBase: productoCreado.precioBase,
          aplicaImpuesto: productoCreado.aplicaImpuesto,
          idMarca: productoCreado.marca.idMarca,
          idCondicion: productoCreado.condicion?.idCondicion ?? null,
          idGenero: productoCreado.genero?.idGenero ?? null,
          idCategorias: productoCreado.categorias.map(categoria => categoria.idCategoria),
        });
        this.categoriasSeleccionadas.set(productoCreado.categorias.map(categoria => categoria.idCategoria));
        return of(productoCreado);
      })
    );
  }

  private guardarProductoBase(): Observable<AdminProducto> {
    const seleccionado = this.seleccionado();
    const dto = this.crearProductoDto();

    if (!seleccionado) {
      return this.adminService.crearProductoDetalle(dto);
    }

    return this.adminService.actualizarProducto(seleccionado.idProducto, dto).pipe(
      map(productos => productos.find(producto => producto.idProducto === seleccionado.idProducto) ?? seleccionado)
    );
  }

  private guardarImagenSiCorresponde(producto: AdminProducto): Observable<AdminProducto> {
    const imagen = this.imagenForm.getRawValue();
    if (!imagen.urlImagen.trim()) {
      return of(producto);
    }

    return this.adminService.agregarImagen(producto.idProducto, imagen).pipe(
      map(() => producto)
    );
  }

  private guardarItemSiCorresponde(producto: AdminProducto, debeGuardarItem: boolean): Observable<AdminProducto> {
    if (!debeGuardarItem) {
      return of(producto);
    }

    const itemSeleccionado = this.itemSeleccionado();
    const dto = this.crearItemDto(producto);
    const request = itemSeleccionado
      ? this.adminService.actualizarItem(itemSeleccionado.idProductoItem, dto)
      : this.adminService.crearItem(dto);

    return request.pipe(map(() => producto));
  }

  private prepararItemAntesDeGuardar(): void {
    if (!this.itemForm.controls.sku.value) {
      this.generarSkuSilencioso();
    }

    const precioBase = this.productoForm.controls.precioBase.value;
    if (precioBase && precioBase > 0) {
      this.itemForm.controls.precioVenta.setValue(precioBase);
    }
  }

  private itemTieneDatos(): boolean {
    const form = this.itemForm.getRawValue();
    return Boolean(
      form.idTalla ||
      form.idColor ||
      form.sku.trim() ||
      form.costoCompra !== null ||
      form.stock !== null
    );
  }

  private crearProductoDto(): AdminProductoDto {
    const form = this.productoForm.getRawValue();
    return {
      nombre: form.nombre,
      descripcion: form.descripcion,
      temporada: form.temporada,
      precioBase: Number(form.precioBase),
      aplicaImpuesto: form.aplicaImpuesto,
      idMarca: Number(form.idMarca),
      idCondicion: Number(form.idCondicion),
      idGenero: Number(form.idGenero),
      idCategorias: form.idCategorias.map(Number),
    };
  }

  private crearItemDto(producto: AdminProducto): AdminItemDto {
    const form = this.itemForm.getRawValue();
    return {
      idProducto: producto.idProducto,
      idTalla: Number(form.idTalla),
      idColor: Number(form.idColor),
      idEstadoProductoItem: 1,
      sku: form.sku,
      precioVenta: Number(this.productoForm.controls.precioBase.value ?? form.precioVenta),
      costoCompra: Number(form.costoCompra),
      stock: Number(form.stock),
      autenticado: form.autenticado,
    };
  }

  private tipoTallaEsperado(): string {
    const idsCategorias = this.categoriasSeleccionadas();
    const categorias = this.catalogos()?.categorias ?? [];
    const nombres = idsCategorias
      .map(id => categorias.find(categoria => categoria.idCategoria === id)?.nombre ?? '')
      .map(nombre => this.normalizarSku(nombre));

    const tieneCalzado = nombres.includes('CALZADO');
    const tieneRopa = nombres.includes('ROPA');

    if (tieneCalzado === tieneRopa) {
      return '';
    }

    return tieneCalzado ? 'CALZADO' : 'ROPA';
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
