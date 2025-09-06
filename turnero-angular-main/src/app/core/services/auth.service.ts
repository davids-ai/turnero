// Servicio de autenticación
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UsuarioModel } from '../models/usuario.model';
import { environment } from '../../../environments/environment';

@Injectable({
	providedIn: 'root'
})
export class AuthService {
	constructor(private http: HttpClient) {}

	   login(usuario: string, password: string): Observable<UsuarioModel> {
		   return this.http.post<UsuarioModel>(`${environment.apiUrl}/api/auth/login`, { usuario, password }, { withCredentials: true });
	   }

	   logout(usuario: string): Observable<any> {
		   return this.http.post<any>(`${environment.apiUrl}/api/auth/logout`, { usuario });
	   }
}
