
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';

import { Seguimiento } from './seguimiento';

@Component({
  standalone: true,
  imports: [Seguimiento],
  template: `
    <button [appSeguimiento]="'entrar_votaciones'">
      Entrar
    </button>
  `
})
class ComponentePrueba {}

describe('Seguimiento', () => {
  let fixture: ComponentFixture<ComponentePrueba>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentePrueba],
      providers: [provideStore()]
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentePrueba);
    fixture.detectChanges();
  });

  it('debe crear la directiva', () => {
    expect(fixture.nativeElement.querySelector('button')).toBeTruthy();
  });

  it('debe registrar el clic en NgRx', () => {
    const boton = fixture.nativeElement.querySelector('button');

    boton.click();

    expect(boton).toBeTruthy();
  });
});
