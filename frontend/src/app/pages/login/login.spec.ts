import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Login } from './login';

@Component({
  template: '',
})
class DummyAdmin {}

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login, DummyAdmin],
      providers: [provideRouter([{ path: 'admin', component: DummyAdmin }])],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the login form prepared for backend auth', () => {
    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Iniciar sesion');
    expect(host.querySelector('[data-testid="login-usuario"]')).toBeTruthy();
    expect(host.querySelector('[data-testid="login-password"]')).toBeTruthy();
    expect(host.textContent).toContain('Spring Security + JWT');
  });

  it('shows a mock message when submitting valid credentials', async () => {
    setInputValue('login-usuario', 'admin');
    setInputValue('login-password', '123');

    const button = fixture.nativeElement.querySelector('[data-testid="login-submit"]') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const host: HTMLElement = fixture.nativeElement;

    expect(host.textContent).toContain('Acceso admin temporal aprobado');
  });

  function setInputValue(testId: string, value: string): void {
    const input = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`) as HTMLInputElement;

    input.value = value;
    input.dispatchEvent(new Event('input'));
  }
});
