
import { Component } from '@angular/core';

import {
  MapComponent,
  MarkerComponent,
  PopupComponent,
  provideMapboxGL
} from 'ngx-mapbox-gl';

import { MAPBOX_CONFIG } from '../../config/mapbox.config';

@Component({
  selector: 'app-mapa',
  standalone: true,
  imports: [
    MapComponent,
    MarkerComponent,
    PopupComponent
  ],
  providers: [
    provideMapboxGL({
      accessToken: MAPBOX_CONFIG.accessToken
    })
  ],
  templateUrl: './mapa.html',
  styleUrl: './mapa.scss'
})
export class Mapa {
  center: [number, number] = [-86.5, 14.8];
  zoom = 6;
  marker: [number, number] = [-87.2068, 14.0818];
  mostrarPopup = false;
}
