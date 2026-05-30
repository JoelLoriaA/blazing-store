import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { CarritoService } from '../../services/carrito';
import { ProductoDetalle } from './producto-detalle';

describe('ProductoDetalle', () => {
  async function setup(id: string): Promise<ComponentFixture<ProductoDetalle>> {
    TestBed.resetTestingModule();

    await TestBed.configureTestingModule({
      imports: [ProductoDetalle],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id })),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProductoDetalle);
    TestBed.inject(CarritoService).limpiarCarrito();
    fixture.detectChanges();
    await fixture.whenStable();

    return fixture;
  }

  it('renders product detail from the route id', async () => {
    const fixture = await setup('1');
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Dunk Low Panda');
    expect(host.textContent).toContain('Blazing Select');
    expect(host.textContent).toContain('Sneakers');
    expect(host.textContent).toContain('Sneaker clasico');
    expect(host.querySelectorAll('[data-testid="producto-imagen"]').length).toBe(1);
  });

  it('resolves the selected variant by size and color', async () => {
    const fixture = await setup('1');

    selectValue(fixture, 'talla', 'US 8');
    selectValue(fixture, 'color', 'Blanco/Negro');
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('₡89');
    expect(host.textContent).toContain('2 disponibles');
    expect(host.querySelector<HTMLButtonElement>('[data-testid="agregar-carrito"]')?.disabled).toBe(false);
  });

  it('disables add to cart before selecting a variant', async () => {
    const fixture = await setup('1');
    const button = fixture.nativeElement.querySelector('[data-testid="agregar-carrito"]') as HTMLButtonElement;

    expect(button.disabled).toBe(true);
  });

  it('adds the selected product item to the cart', async () => {
    const fixture = await setup('1');
    const carritoService = TestBed.inject(CarritoService);

    selectValue(fixture, 'talla', 'US 8');
    selectValue(fixture, 'color', 'Blanco/Negro');
    fixture.detectChanges();
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('[data-testid="agregar-carrito"]') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const items = carritoService.obtenerItems();
    const host: HTMLElement = fixture.nativeElement;

    expect(items.length).toBe(1);
    expect(items[0].productoItem.idProductoItem).toBe(101);
    expect(items[0].cantidad).toBe(1);
    expect(host.textContent).toContain('BLZ-DLP-BN-US8 agregado al carrito');
  });

  it('shows a friendly message when the product does not exist', async () => {
    const fixture = await setup('999');
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Producto no encontrado');
    expect(host.querySelector<HTMLAnchorElement>('a[href="/catalogo"]')?.textContent).toContain('Volver al catalogo');
  });

  function selectValue(
    fixture: ComponentFixture<ProductoDetalle>,
    testId: string,
    value: string
  ): void {
    const select = fixture.nativeElement.querySelector(`[data-testid="selector-${testId}"]`) as HTMLSelectElement;

    select.value = value;
    select.dispatchEvent(new Event('change'));
  }
});
