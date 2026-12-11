import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { VotacionesApiService } from '../../services/votaciones-api.service';

@Component({
  selector: 'app-votaciones',
  standalone: false,
  templateUrl: './votaciones.html',
  styleUrl: './votaciones.scss'
})
export class Votaciones implements OnInit {

  mensajeError = '';
  mensajeExito = '';
  guardando = false;

  constructor(
    private votacionesApi: VotacionesApiService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Consultar la API únicamente desde el navegador
    if (isPlatformBrowser(this.platformId)) {
      this.votacionesApi.obtenerVotos().subscribe({
        error: (error) => {
          this.mensajeError =
            'No se pudieron cargar las propuestas. Verifica que Express esté funcionando.';
          console.error(error);
        }
      });
    }
  }

  agregarPropuesta(datos: {
    titulo: string;
    descripcion: string;
  }): void {

    this.guardando = true;
    this.mensajeError = '';
    this.mensajeExito = '';

    this.votacionesApi.crearVoto(datos).subscribe({
      next: () => {
        this.guardando = false;
        this.mensajeExito = '¡Propuesta registrada correctamente!';
      },
      error: (error) => {
        this.guardando = false;
        this.mensajeError =
          error.message || 'No se pudo registrar la propuesta.';
        console.error(error);
      }
    });
  }
}