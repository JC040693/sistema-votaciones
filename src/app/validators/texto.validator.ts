
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function longitudMinimaPersonalizada(minimo: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {

    const valor = control.value;

    if (!valor) {
      return null;
    }

    return valor.trim().length >= minimo
      ? null
      : {
          longitudMinimaPersonalizada: {
            requerido: minimo,
            actual: valor.trim().length
          }
        };
  };
}
