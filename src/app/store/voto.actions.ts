
import { createAction, props } from '@ngrx/store';
import { Voto } from './voto.model';

export const agregarVoto = createAction(
  '[Votaciones] Agregar propuesta',
  props<{ voto: Voto }>()
);

export const cargarVotos = createAction(
  '[Votaciones] Cargar propuestas',
  props<{ votos: Voto[] }>()
);

export const eliminarVoto = createAction(
  '[Votaciones] Eliminar propuesta',
  props<{ id: number }>()
);

export const votarPositivo = createAction(
  '[Votaciones] Voto positivo',
  props<{ id: number }>()
);

export const votarNegativo = createAction(
  '[Votaciones] Voto negativo',
  props<{ id: number }>()
);

// Registrar interacciones de los usuarios
export const registrarClick = createAction(
  '[Seguimiento] Registrar clic',
  props<{ etiqueta: string }>()
);
