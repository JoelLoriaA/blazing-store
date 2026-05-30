import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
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
    expect(host.textContent).toContain('Streetwear');
    expect(host.textContent).toContain('Sneakers');
    expect(host.textContent).toContain('Accesorios');
  });
});
