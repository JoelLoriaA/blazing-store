import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let component: Catalogo;
  let fixture: ComponentFixture<Catalogo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalogo],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Catalogo);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders mock products with product cards', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Catalogo Blazing');
    expect(host.querySelectorAll('app-product-card').length).toBe(3);
    expect(host.textContent).toContain('Dunk Low Panda');
  });

  it('filters products by category and item size', async () => {
    selectOption('categoria', 'Sneakers');
    selectOption('talla', 'US 8');
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelectorAll('app-product-card').length).toBe(1);
    expect(host.textContent).toContain('Dunk Low Panda');
    expect(host.textContent).not.toContain('Vintage Graphic Tee');
  });

  it('shows an empty state when filters have no matches', async () => {
    setInputValue('texto', 'producto inexistente');
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelectorAll('app-product-card').length).toBe(0);
    expect(host.textContent).toContain('No encontramos productos');
  });

  it('clears active filters', async () => {
    setInputValue('texto', 'producto inexistente');
    fixture.detectChanges();
    await fixture.whenStable();

    const clearButton = fixture.nativeElement.querySelector('[data-testid="limpiar-filtros"]') as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelector<HTMLInputElement>('[data-testid="filtro-texto"]')?.value).toBe('');
    expect(host.querySelectorAll('app-product-card').length).toBe(3);
  });

  function setInputValue(testId: string, value: string): void {
    const input = fixture.nativeElement.querySelector(`[data-testid="filtro-${testId}"]`) as HTMLInputElement;

    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function selectOption(testId: string, value: string): void {
    const select = fixture.nativeElement.querySelector(`[data-testid="filtro-${testId}"]`) as HTMLSelectElement;

    select.value = value;
    select.dispatchEvent(new Event('change'));
  }
});
