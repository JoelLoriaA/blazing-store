import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders reusable footer content and navigation', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.querySelector('footer')).toBeTruthy();
    expect(host.textContent).toContain('BLAZING');
    expect(host.querySelector('a[routerLink="/catalogo"]')?.textContent).toContain('Catalogo');
    expect(host.querySelector('a[routerLink="/acerca-de"]')?.textContent).toContain('Acerca de');
  });
});
