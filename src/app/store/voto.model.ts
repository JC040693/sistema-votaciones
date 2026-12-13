
export interface Voto {
  id: number;
  titulo: string;
  descripcion: string;
  votosPositivos: number;
  votosNegativos: number;
}

export interface SeguimientoClick {
  etiqueta: string;
  cantidad: number;
}

export interface VotoState {
  votos: Voto[];
  seguimientos: SeguimientoClick[];
}

export const initialState: VotoState = {
  votos: [],
  seguimientos: []
};
