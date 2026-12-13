
import {
  Directive,
  ElementRef,
  HostListener,
  Input
} from '@angular/core';

import { Store } from '@ngrx/store';
import { registrarClick } from '../store/voto.actions';

@Directive({
  selector: '[appSeguimiento]',
  standalone: true
})
export class Seguimiento {

  @Input('appSeguimiento') etiqueta = '';

  constructor(
    private elementRef: ElementRef,
    private store: Store
  ) {}

  @HostListener('click')
  registrarClick(): void {
    const elemento = this.elementRef.nativeElement;

    console.log('Clic registrado:', {
      etiqueta: this.etiqueta,
      elemento: elemento.tagName,
      fecha: new Date()
    });

    this.store.dispatch(
      registrarClick({ etiqueta: this.etiqueta })
    );
  }
}
