
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideStore } from '@ngrx/store';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { vi } from 'vitest';

import { Inicio } from './inicio';
import { AuthService } from '../../services/auth.service';
import { votoReducer } from '../../store/voto.reducer';
import { Seguimiento } from '../../directives/seguimiento';

@Component({
  selector: 'app-animacion',
  standalone: true,
  template: ''
})
class AnimacionMock {}

@Component({
  selector: 'app-registro',
  standalone: true,
  template: ''
})
class RegistroMock {}

@Component({
  selector: 'app-listado',
  standalone: true,
  template: ''
})
class ListadoMock {}

describe('Inicio', () => {
  let component: Inicio;
  let fixture: ComponentFixture<Inicio>;

  const authServiceMock = {
    login: vi.fn(),
    logout: vi.fn()
  };

  const routerMock = {
    navigate: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Inicio],
      imports: [
        Seguimiento,
        AnimacionMock,
        RegistroMock,
        ListadoMock
      ],
      providers: [
        provideStore({ votos: votoReducer }),
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Inicio);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('debe crear el componente Inicio', () => {
    expect(component).toBeTruthy();
  });

  it('debe inicializar los seguimientos vacíos', async () => {
    const seguimientos = await firstValueFrom(component.seguimientos$);
    expect(seguimientos).toEqual([]);
  });

  it('debe ejecutar el inicio de sesión', () => {
    component.entrarVotaciones();
    expect(authServiceMock.login).toHaveBeenCalled();
  });

  it('debe navegar a votaciones', () => {
    component.entrarVotaciones();
    expect(routerMock.navigate).toHaveBeenCalledWith(['/votaciones']);
  });

  it('debe ejecutar el cierre de sesión', () => {
    component.cerrarSesion();
    expect(authServiceMock.logout).toHaveBeenCalled();
  });
});
