import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Usuario {
	id_usuario: number;
	nombre: string;
	usuario: string;
	password: string;
	rol: string;
	activo: number;
	fecha_creacion: string;
}

@Injectable({ providedIn: 'root' })
export class UsuariosService {
	private apiUrl = environment.apiUrl + '/api/usuarios';

	constructor(private http: HttpClient) {}

	// GET /api/usuarios (requiere cookies de sesión)
	getUsuarios(): Observable<Usuario[]> {
		return this.http.get<Usuario[]>(this.apiUrl, { withCredentials: true });
	}

	// POST /api/usuarios (no requiere cookies de sesión)
		crearUsuario(usuario: Partial<Usuario>): Observable<Usuario> {
			// Solo enviar los campos requeridos
			const body = {
				nombre: usuario.nombre,
				usuario: usuario.usuario,
				password: usuario.password,
				rol: usuario.rol
			};
			return this.http.post<Usuario>(this.apiUrl, body);
		}

	// DELETE /api/usuarios (requiere cookies de sesión)
	eliminarUsuario(id_usuario: number): Observable<any> {
		return this.http.delete(`${this.apiUrl}/${id_usuario}`, { withCredentials: true });
	}

	// PATCH /api/usuarios/{id} (requiere cookies de sesión)
	actualizarUsuario(id_usuario: number, cambios: Partial<Usuario>): Observable<Usuario> {
		return this.http.patch<Usuario>(`${this.apiUrl}/${id_usuario}`, cambios, { withCredentials: true });
	}

	// PATCH /api/usuarios/{id}/activar (requiere cookies de sesión)
	activarUsuario(id_usuario: number): Observable<Usuario> {
		return this.http.patch<Usuario>(`${this.apiUrl}/${id_usuario}/activar`, {}, { withCredentials: true });
	}
}
