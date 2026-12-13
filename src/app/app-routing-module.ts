
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Inicio } from './pages/inicio/inicio';
import { Votaciones } from './pages/votaciones/votaciones';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    component: Inicio
  },
  {
    path: 'votaciones',
    component: Votaciones,
    canActivate: [AuthGuard]
  },
  {
    path: 'mapa',
    loadComponent: () =>
      import('./pages/mapa/mapa').then(m => m.Mapa)
  },
  {
    path: '**',
    redirectTo: 'inicio'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
