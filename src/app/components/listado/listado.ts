
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Voto, VotoState } from '../../store/voto.model';
import {
  eliminarVoto,
  votarPositivo,
  votarNegativo
} from '../../store/voto.actions';

@Component({
  selector: 'app-listado',
  standalone: false,
  templateUrl: './listado.html',
  styleUrl: './listado.scss'
})
export class Listado {

  votos$: Observable<Voto[]>;

  constructor(
    private store: Store<{ votos: VotoState }>
  ) {
    this.votos$ = this.store.select(state => state.votos.votos);
  }

  votarAFavor(id: number): void {
    this.store.dispatch(votarPositivo({ id }));
  }

  votarEnContra(id: number): void {
    this.store.dispatch(votarNegativo({ id }));
  }

  eliminar(id: number): void {
    this.store.dispatch(eliminarVoto({ id }));
  }

}

