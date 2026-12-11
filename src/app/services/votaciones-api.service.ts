import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';

import { Observable, from, throwError } from 'rxjs';
import { concatMap, map, tap } from 'rxjs/operators';

import { Voto, VotoState } from '../store/voto.model';
import { agregarVoto, cargarVotos } from '../store/voto.actions';

import { APP_CONFIG, AppConfig } from '../config/app-config';
import { VotacionesDB } from '../database/votaciones.db';

interface ApiResponse {
  success: boolean;
  mensaje: string;
  voto?: Voto;
}

@Injectable({
  providedIn: 'root'
})
export class VotacionesApiService {

  constructor(
    private http: HttpClient,
    private store: Store<{ votos: VotoState }>,
    private db: VotacionesDB,
    @Inject(APP_CONFIG) private config: AppConfig
  ) {}

  // Obtener propuestas desde Express
  obtenerVotos(): Observable<Voto[]> {
    return this.http
      .get<Voto[]>(`${this.config.apiUrl}/votos`)
      .pipe(
        tap(votos => {
          this.store.dispatch(cargarVotos({ votos }));
        })
      );
  }

  // Registrar propuesta en Express, NgRx y Dexie
  crearVoto(datos: {
    titulo: string;
    descripcion: string;
  }): Observable<Voto> {

    return this.http
      .post<ApiResponse>(`${this.config.apiUrl}/votos`, datos)
      .pipe(
        concatMap(respuesta => {

          if (!respuesta.success || !respuesta.voto) {
            return throwError(() =>
              new Error(respuesta.mensaje || 'No se pudo registrar la propuesta.')
            );
          }

          const nuevoVoto = respuesta.voto;

          // Actualizar NgRx después de la confirmación de Express
          this.store.dispatch(agregarVoto({
            voto: nuevoVoto
          }));

          // Guardar también en Dexie de forma asíncrona
          return from(this.db.votos.put(nuevoVoto)).pipe(
            map(() => nuevoVoto)
          );
        })
      );
  }
}