import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaVoto } from './tarjeta-voto';

describe('TarjetaVoto', () => {
  let component: TarjetaVoto;
  let fixture: ComponentFixture<TarjetaVoto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TarjetaVoto],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaVoto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
