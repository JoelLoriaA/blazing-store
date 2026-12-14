import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { I18nService } from '../../../core/i18n/i18n.service';
import { API_BASE_URL } from '../../../core/services/api-config';
import { AdminCategorias } from './admin-categorias';

describe('AdminCategorias', () => {
  let component: AdminCategorias;
  let fixture: ComponentFixture<AdminCategorias>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    window.localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [AdminCategorias],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminCategorias);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/categorias`).flush([
      { idCategoria: 1, nombre: 'Calzado', descripcion: 'Zapatos', activo: true },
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

  it('renders category maintenance data', () => {
    expect(fixture.nativeElement.textContent).toContain('Categorias');
    expect(fixture.nativeElement.textContent).toContain('Calzado');
  });

  it('renders category maintenance labels in English when language changes', () => {
    const i18n = TestBed.inject(I18nService);

    i18n.cambiarIdioma('en');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Categories');
    expect(fixture.nativeElement.textContent).toContain('New category');
    expect(fixture.nativeElement.textContent).toContain('Actions');
  });

  it('shows a visible success message when a category is deleted', async () => {
    const deleteButton = fixture.nativeElement.querySelector('.ghost-action.danger') as HTMLButtonElement;

    deleteButton.click();
    httpTesting.expectOne(`${API_BASE_URL}/admin/catalogos/categorias/1`).flush({ mensaje: 'Categoria eliminada' });
    httpTesting.expectOne(`${API_BASE_URL}/catalogos/categorias`).flush([]);
    fixture.detectChanges();
    await fixture.whenStable();

    const message = fixture.nativeElement.querySelector('.admin-message--success') as HTMLElement;
    expect(message.textContent).toContain('Categoria eliminada exitosamente.');
  });
});
