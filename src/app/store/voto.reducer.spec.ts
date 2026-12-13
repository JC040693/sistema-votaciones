
import { votoReducer } from './voto.reducer';
import { initialState } from './voto.model';
import {
  registrarClick,
  agregarVoto,
  votarPositivo,
  votarNegativo
} from './voto.actions';

describe('Voto Reducer', () => {

  it('debe devolver el estado inicial', () => {
    const state = votoReducer(undefined, { type: '@@init' });

    expect(state).toEqual(initialState);
  });

  it('debe registrar un nuevo clic con cantidad 1', () => {
    const state = votoReducer(
      initialState,
      registrarClick({ etiqueta: 'entrar_votaciones' })
    );

    expect(state.seguimientos.length).toBe(1);
    expect(state.seguimientos[0]).toEqual({
      etiqueta: 'entrar_votaciones',
      cantidad: 1
    });
  });

  it('debe incrementar el contador de una etiqueta existente', () => {
    const primerEstado = votoReducer(
      initialState,
      registrarClick({ etiqueta: 'entrar_votaciones' })
    );

    const segundoEstado = votoReducer(
      primerEstado,
      registrarClick({ etiqueta: 'entrar_votaciones' })
    );

    expect(segundoEstado.seguimientos[0].cantidad).toBe(2);
  });

  it('debe registrar etiquetas diferentes por separado', () => {
    let state = votoReducer(
      initialState,
      registrarClick({ etiqueta: 'entrar_votaciones' })
    );

    state = votoReducer(
      state,
      registrarClick({ etiqueta: 'cerrar_sesion' })
    );

    expect(state.seguimientos.length).toBe(2);
    expect(state.seguimientos[0].cantidad).toBe(1);
    expect(state.seguimientos[1].cantidad).toBe(1);
  });

  it('debe conservar las propuestas al registrar un clic', () => {
    const propuesta = {
      id: 1,
      titulo: 'Mejorar instalaciones',
      descripcion: 'Mejorar las instalaciones de la universidad.',
      votosPositivos: 0,
      votosNegativos: 0
    };

    const estadoConPropuesta = {
      ...initialState,
      votos: [propuesta]
    };

    const state = votoReducer(
      estadoConPropuesta,
      registrarClick({ etiqueta: 'entrar_votaciones' })
    );

    expect(state.votos).toEqual([propuesta]);
    expect(state.seguimientos.length).toBe(1);
  });

  it('debe incrementar los votos positivos', () => {
    const propuesta = {
      id: 1,
      titulo: 'Mejorar instalaciones',
      descripcion: 'Mejorar las instalaciones de la universidad.',
      votosPositivos: 0,
      votosNegativos: 0
    };

    const estado = {
      ...initialState,
      votos: [propuesta]
    };

    const state = votoReducer(
      estado,
      votarPositivo({ id: 1 })
    );

    expect(state.votos[0].votosPositivos).toBe(1);
  });

  it('debe incrementar los votos negativos', () => {
    const propuesta = {
      id: 1,
      titulo: 'Mejorar instalaciones',
      descripcion: 'Mejorar las instalaciones de la universidad.',
      votosPositivos: 0,
      votosNegativos: 0
    };

    const estado = {
      ...initialState,
      votos: [propuesta]
    };

    const state = votoReducer(
      estado,
      votarNegativo({ id: 1 })
    );

    expect(state.votos[0].votosNegativos).toBe(1);
  });

});
