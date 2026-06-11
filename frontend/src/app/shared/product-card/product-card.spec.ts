import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { MOCK_PRODUCTOS } from '../../core/mocks/productos.mock';
import { API_BASE_URL } from '../../core/services/api-config';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  let fixture: ComponentFixture<ProductCard>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCard],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    httpTesting = TestBed.inject(HttpTestingController);
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/impuesto`).flush({ tasaImpuesto: 0 });
    fixture.componentRef.setInput('producto', MOCK_PRODUCTOS[0]);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('renders product summary from the base product', () => {
    const host: HTMLElement = fixture.nativeElement;
    const cardLink = host.querySelector<HTMLAnchorElement>('a.product-card');

    expect(host.textContent).toContain('Dunk Low Panda');
    expect(host.textContent).toContain('Blazing Select');
    expect(host.textContent).toContain('Sneakers');
    expect(host.textContent).toContain('Desde');
    expect(host.textContent).toContain('₡89');
    expect(host.textContent).toContain('4 disponibles');
    expect(cardLink?.textContent).toContain('Ver detalle');
    expect(cardLink?.getAttribute('href')).toBe('/producto/1');
  });

  it('shows sold out when no active item has stock', async () => {
    fixture.componentRef.setInput('producto', {
      ...MOCK_PRODUCTOS[0],
      items: MOCK_PRODUCTOS[0].items.map(item => ({ ...item, stock: 0 })),
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Agotado');
  });

  it('uses a visual fallback when the product has no image', async () => {
    fixture.componentRef.setInput('producto', {
      ...MOCK_PRODUCTOS[0],
      imagenes: [],
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelector('[data-testid="product-image-fallback"]')).toBeTruthy();
  });

  it('renders the product image when an image URL is available', async () => {
    fixture.componentRef.setInput('producto', {
      ...MOCK_PRODUCTOS[0],
      imagenes: [{
        idImagenProducto: 1,
        url: 'https://example.com/producto.jpg',
        textoAlternativo: 'Foto del producto',
        principal: true,
        orden: 1,
      }],
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const image = fixture.nativeElement.querySelector('[data-testid="product-image"]') as HTMLImageElement;

    expect(image).toBeTruthy();
    expect(image.getAttribute('src')).toBe('https://example.com/producto.jpg');
    expect(image.getAttribute('alt')).toBe('Foto del producto');
  });
});
