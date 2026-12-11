
export interface Voto {
  id: number;
  titulo: string;
  descripcion: string;
  votosPositivos: number;
  votosNegativos: number;
}

export interface VotoState {
  votos: Voto[];
}

export const initialState: VotoState = {
  votos: []
};
