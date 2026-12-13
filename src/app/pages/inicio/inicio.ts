
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectSeguimientos } from '../../store/voto.selectors';
import { SeguimientoClick } from '../../store/voto.model';

@Component({
  selector: 'app-inicio',
  standalone: false,
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {

  seguimientos$: Observable<SeguimientoClick[]>;

  constructor(
    private authService: AuthService,
    private router: Router,
    private store: Store
  ) {
    this.seguimientos$ = this.store.select(selectSeguimientos);
  }

  entrarVotaciones(): void {
    this.authService.login();
    this.router.navigate(['/votaciones']);
  }

  cerrarSesion(): void {
    this.authService.logout();
  }
}
