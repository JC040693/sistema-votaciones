
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';

import { agregarVoto } from '../../store/voto.actions';
import { Voto, VotoState } from '../../store/voto.model';

@Component({
  selector: 'app-votaciones',
  standalone: false,
  templateUrl: './votaciones.html',
  styleUrl: './votaciones.scss'
})
export class Votaciones {

  constructor(
    private store: Store<{ votos: VotoState }>
  ) {}

  agregarPropuesta(datos: { titulo: string; descripcion: string }): void {

    const nuevaPropuesta: Voto = {
      id: Date.now(),
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      votosPositivos: 0,
      votosNegativos: 0
    };

    this.store.dispatch(agregarVoto({
      voto: nuevaPropuesta
    }));

  }

}
