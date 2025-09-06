import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
	constructor(private router: Router) {}

	canActivate(): boolean | UrlTree {
		// Verifica si hay usuario en localStorage (ajusta según tu lógica de sesión)
		const usuario = localStorage.getItem('usuario');
		if (usuario) {
			return true;
		} else {
			// Si no está autenticado, redirige al login
			return this.router.parseUrl('/login');
		}
	}
}
