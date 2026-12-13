import { createFeatureSelector, createSelector } from '@ngrx/store';
import { VotoState } from './voto.model';

export const selectVotoState =
  createFeatureSelector<VotoState>('votos');

export const selectSeguimientos = createSelector(
  selectVotoState,
  (state) => state.seguimientos
);