
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { votoReducer } from './store/voto.reducer';
import { Registro } from './components/registro/registro';
import { Listado } from './components/listado/listado';
import { TarjetaVoto } from './components/tarjeta-voto/tarjeta-voto';
import { Inicio } from './pages/inicio/inicio';
import { Votaciones } from './pages/votaciones/votaciones';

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
    StoreModule.forRoot({
      votos: votoReducer
    }),
    StoreDevtoolsModule.instrument({
      maxAge: 25
    })
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule {}
