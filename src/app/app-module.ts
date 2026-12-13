import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { Animacion } from './components/animacion/animacion';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { votoReducer } from './store/voto.reducer';
import { Seguimiento } from './directives/seguimiento';
import { Registro } from './components/registro/registro';
import { Listado } from './components/listado/listado';
import { TarjetaVoto } from './components/tarjeta-voto/tarjeta-voto';

import { Inicio } from './pages/inicio/inicio';
import { Votaciones } from './pages/votaciones/votaciones';

import {
  APP_CONFIG,
  APP_CONFIG_VALUE
} from './config/app-config';

import {
  PROPUESTA_SERVICE,
  PropuestaServiceImpl
} from './services/propuesta.service';

import {
  AuditoriaBase,
  AuditoriaService
} from './services/auditoria.service';

@NgModule({
  declarations: [
    App,
    Registro,
    Listado,
    TarjetaVoto,
    Inicio,
    Votaciones
  ],
imports: [
  BrowserModule,
  AppRoutingModule,
  RouterModule,
  ReactiveFormsModule,
  Animacion,
  Seguimiento,
  StoreModule.forRoot({
    votos: votoReducer
  }),
  StoreDevtoolsModule.instrument({
    maxAge: 25
  })
],
providers: [
  provideHttpClient(),
  {
    provide: APP_CONFIG,
    useValue: APP_CONFIG_VALUE
  },
  {
    provide: PROPUESTA_SERVICE,
    useClass: PropuestaServiceImpl
  },
  AuditoriaService,
  {
    provide: AuditoriaBase,
    useExisting: AuditoriaService
  }
],
  bootstrap: [App]
})
export class AppModule {}