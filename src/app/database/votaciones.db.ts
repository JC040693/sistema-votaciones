import Dexie, { Table } from 'dexie';
import { Injectable } from '@angular/core';
import { Voto } from '../store/voto.model';

@Injectable({
  providedIn: 'root'
})
export class VotacionesDB extends Dexie {
  votos!: Table<Voto, number>;

  constructor() {
    super('SistemaVotacionesDB');

    this.version(1).stores({
      votos: 'id, titulo'
    });
  }
}
