
import { Injectable, InjectionToken } from '@angular/core';

export interface PropuestaService {
  obtenerMensaje(): string;
}

export const PROPUESTA_SERVICE =
  new InjectionToken<PropuestaService>('PROPUESTA_SERVICE');

@Injectable({
  providedIn: 'root'
})
export class PropuestaServiceImpl implements PropuestaService {

  obtenerMensaje(): string {
    return 'Servicio de propuestas conectado correctamente.';
  }
}
