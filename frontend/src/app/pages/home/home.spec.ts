import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { API_BASE_URL } from '../../core/services/api-config';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/impuesto`).flush({ tasaImpuesto: 13 });
    httpTesting.expectOne(`${API_BASE_URL}/productos`).flush({ content: [] });
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the Blazing ecommerce hero with a catalog CTA', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelector('h1')?.textContent).toContain('Vintage. Sneakers. Cultura.');
    expect(host.querySelector('img[src="/images/home/herobanner.png"]')).toBeTruthy();
    expect(host.querySelector('a[routerLink="/catalogo"]')?.textContent).toContain('Ver catalogo');
  });

  it('shows featured urban categories', () => {
    const host: HTMLElement = fixture.nativeElement;
    const categories = Array.from(host.querySelectorAll('[data-testid="featured-category"]'));

    expect(categories.length).toBe(3);
    expect(host.textContent).toContain('Ropa');
    expect(host.textContent).toContain('Calzado');
    expect(host.textContent).toContain('Accesorios');
  });
});
