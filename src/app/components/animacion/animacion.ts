
import { Component } from '@angular/core';

@Component({
  selector: 'app-animacion',
  standalone: true,
  templateUrl: './animacion.html',
  styleUrl: './animacion.scss'
})
export class Animacion {
  mostrarMensaje = true;

  cambiarMensaje(): void {
    this.mostrarMensaje = !this.mostrarMensaje;
  }
}
