
import { Injectable } from '@angular/core';

@Injectable()
export class AuditoriaBase {

  registrarAccion(mensaje: string): string {
    return `Auditoría registrada: ${mensaje}`;
  }
}

@Injectable()
export class AuditoriaService extends AuditoriaBase {

  obtenerEstado(): string {
    return 'Servicio de auditoría activo.';
  }
}
