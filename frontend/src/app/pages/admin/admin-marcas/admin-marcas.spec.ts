import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { I18nService } from '../../../core/i18n/i18n.service';
import { API_BASE_URL } from '../../../core/services/api-config';
import { AdminMarcas } from './admin-marcas';

describe('AdminMarcas', () => {
  let component: AdminMarcas;
  let fixture: ComponentFixture<AdminMarcas>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [AdminMarcas],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminMarcas);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/marcas`).flush([
      { idMarca: 1, nombre: 'Fila', descripcion: 'Marca deportiva', activo: true },
    ]);
    await fixture.whenStable();
    fixture.detectChanges();
  });

  afterEach(() => {
    window.localStorage.clear();
    httpTesting.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders brand maintenance data', () => {
    expect(fixture.nativeElement.textContent).toContain('Marcas');
    expect(fixture.nativeElement.textContent).toContain('Fila');
  });

  it('renders brand maintenance labels in English when language changes', () => {
    const i18n = TestBed.inject(I18nService);

    i18n.cambiarIdioma('en');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Brands');
    expect(fixture.nativeElement.textContent).toContain('New brand');
    expect(fixture.nativeElement.textContent).toContain('Actions');
  });

  it('shows a visible success message when a brand is deleted', async () => {
    const deleteButton = fixture.nativeElement.querySelector('.ghost-action.danger') as HTMLButtonElement;

    deleteButton.click();
    httpTesting.expectOne(`${API_BASE_URL}/admin/catalogos/marcas/1`).flush({ mensaje: 'Marca eliminada' });
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/marcas`).flush([]);
    fixture.detectChanges();
    await fixture.whenStable();

    const message = fixture.nativeElement.querySelector('.admin-message--success') as HTMLElement;
    expect(message.textContent).toContain('Marca eliminada exitosamente.');
  });
});
