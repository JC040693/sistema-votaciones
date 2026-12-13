
import { createReducer, on } from '@ngrx/store';

import {
  agregarVoto,
  cargarVotos,
  eliminarVoto,
  votarPositivo,
  votarNegativo,
  registrarClick
} from './voto.actions';

import { initialState } from './voto.model';

export const votoReducer = createReducer(
  initialState,

  on(cargarVotos, (state, { votos }) => ({
    ...state,
    votos: [...votos]
  })),

  on(agregarVoto, (state, { voto }) => ({
    ...state,
    votos: [...state.votos, voto]
  })),

  on(eliminarVoto, (state, { id }) => ({
    ...state,
    votos: state.votos.filter(voto => voto.id !== id)
  })),

  on(votarPositivo, (state, { id }) => ({
    ...state,
    votos: state.votos.map(voto =>
      voto.id === id
        ? { ...voto, votosPositivos: voto.votosPositivos + 1 }
        : voto
    )
  })),

  on(votarNegativo, (state, { id }) => ({
    ...state,
    votos: state.votos.map(voto =>
      voto.id === id
        ? { ...voto, votosNegativos: voto.votosNegativos + 1 }
        : voto
    )
  })),

  // Registrar y acumular clics por etiqueta
  on(registrarClick, (state, { etiqueta }) => {
    const existe = state.seguimientos.some(
      seguimiento => seguimiento.etiqueta === etiqueta
    );

    return {
      ...state,
      seguimientos: existe
        ? state.seguimientos.map(seguimiento =>
            seguimiento.etiqueta === etiqueta
              ? {
                  ...seguimiento,
                  cantidad: seguimiento.cantidad + 1
                }
              : seguimiento
          )
        : [
            ...state.seguimientos,
            { etiqueta, cantidad: 1 }
          ]
    };
  })
);
