import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { longitudMinimaPersonalizada } from '../../validators/texto.validator';

@Component({
  selector: 'app-registro',
  standalone: false,
  templateUrl: './registro.html',
  styleUrl: './registro.scss'
})
export class Registro {

  @Output() propuestaCreada = new EventEmitter<{
    titulo: string;
    descripcion: string;
  }>();

  @Input() guardando = false;

  formulario: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      titulo: ['', [
        Validators.required,
        Validators.minLength(5)
      ]],
      descripcion: ['', [
        Validators.required,
        longitudMinimaPersonalizada(20)
      ]]
    });
  }

  hasError(campo: string, error: string): boolean {
    const control = this.formulario.get(campo);

    return !!(
      control &&
      control.hasError(error) &&
      (control.touched || control.dirty)
    );
  }

  registrarPropuesta(): void {
    if (this.formulario.invalid || this.guardando) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.propuestaCreada.emit({
      titulo: this.formulario.value.titulo,
      descripcion: this.formulario.value.descripcion
    });

    this.formulario.reset();
  }
}