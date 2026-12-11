
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-inicio',
  standalone: false,
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  entrarVotaciones(): void {
    this.authService.login();
    this.router.navigate(['/votaciones']);
  }

  cerrarSesion(): void {
    this.authService.logout();
  }
}
