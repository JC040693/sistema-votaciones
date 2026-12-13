
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { Votaciones } from './votaciones';
import { VotacionesApiService } from '../../services/votaciones-api.service';
import { votoReducer } from '../../store/voto.reducer';

@Component({
  selector: 'app-registro',
  standalone: false,
  template: ''
})
class RegistroMock {
  @Input() guardando = false;
  @Output() propuestaCreada = new EventEmitter<{
    titulo: string;
    descripcion: string;
  }>();
}

@Component({
  selector: 'app-listado',
  standalone: false,
  template: ''
})
class ListadoMock {}

describe('Votaciones', () => {
  let component: Votaciones;
  let fixture: ComponentFixture<Votaciones>;

  const apiServiceMock = {
    obtenerVotos: vi.fn().mockReturnValue(of([])),
    crearVoto: vi.fn()
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    apiServiceMock.obtenerVotos.mockReturnValue(of([]));

    await TestBed.configureTestingModule({
      declarations: [
        Votaciones,
        RegistroMock,
        ListadoMock
      ],
      imports: [
        CommonModule,
        RouterModule.forRoot([])
      ],
      providers: [
        provideStore({ votos: votoReducer }),
        {
          provide: VotacionesApiService,
          useValue: apiServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Votaciones);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('debe crear el componente Votaciones', () => {
    expect(component).toBeTruthy();
  });

  it('debe consultar las propuestas al iniciar', () => {
    expect(apiServiceMock.obtenerVotos).toHaveBeenCalled();
  });

  it('debe iniciar sin mensajes de error', () => {
    expect(component.mensajeError).toBe('');
  });

  it('debe iniciar sin mensajes de éxito', () => {
    expect(component.mensajeExito).toBe('');
  });

  it('debe iniciar sin estado de carga', () => {
    expect(component.guardando).toBe(false);
  });
});
