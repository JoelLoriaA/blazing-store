import { ComponentFixture, TestBed } from '@angular/core/testing';

import { I18nService } from '../../core/i18n/i18n.service';
import { Conocenos } from './conocenos';

describe('Conocenos', () => {
  let fixture: ComponentFixture<Conocenos>;

  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Conocenos],
    }).compileComponents();

    fixture = TestBed.createComponent(Conocenos);
    fixture.detectChanges();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('renders the company story, mission, vision, values and customer benefits', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Conocenos');
    expect(host.textContent).toContain('Historia');
    expect(host.textContent).toContain('Mision');
    expect(host.textContent).toContain('Vision');
    expect(host.textContent).toContain('Valores');
    expect(host.textContent).toContain('Beneficios para el cliente');
  });

  it('supports English content when the language changes', () => {
    const i18n = TestBed.inject(I18nService);

    i18n.cambiarIdioma('en');
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    expect(host.textContent).toContain('About us');
    expect(host.textContent).toContain('Mission');
    expect(host.textContent).toContain('Vision');
    expect(host.textContent).toContain('Customer benefits');
  });
});
