
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideStore } from '@ngrx/store';

import { Listado } from './listado';
import { votoReducer } from '../../store/voto.reducer';

describe('Listado', () => {
  let component: Listado;
  let fixture: ComponentFixture<Listado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Listado],
      providers: [
        provideStore({
          votos: votoReducer
        })
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Listado);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('debe crear el componente Listado', () => {
    expect(component).toBeTruthy();
  });
});
