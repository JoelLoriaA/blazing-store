import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the centered logo image instead of text brand', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;
    const logo = host.querySelector<HTMLImageElement>('.navbar-brand img');

    expect(logo?.getAttribute('src')).toBe('/images/home/logoblazing.png');
    expect(logo?.getAttribute('alt')).toBe('Blazing Store');
    expect(host.querySelector('.navbar-brand')?.textContent?.trim()).toBe('');
  });
});
