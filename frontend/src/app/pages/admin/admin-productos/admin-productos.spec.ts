import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdminProductos } from './admin-productos';

describe('AdminProductos', () => {
  let component: AdminProductos;
  let fixture: ComponentFixture<AdminProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProductos],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminProductos);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the internal admin entry screen', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Admin Blazing');
    expect(host.textContent).toContain('/admin');
    expect(host.textContent).toContain('Productos');
    expect(host.textContent).toContain('Spring Boot + SQL Server');
  });
});
