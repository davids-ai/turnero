import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TurnoModel } from '../models/turno.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TurnosService {
		private apiUrl = environment.apiUrl + '/api';

	constructor(private http: HttpClient) {}

	getTurnos(): Observable<TurnoModel[]> {
		return this.http.get<TurnoModel[]>(`${this.apiUrl}/consulta-turnos`);
	}

	deleteTurno(id: number): Observable<any> {
		return this.http.delete(`${this.apiUrl}/turnos/${id}`);
	}

	createTurno(turno: Partial<TurnoModel>): Observable<TurnoModel> {
		return this.http.post<TurnoModel>(`${this.apiUrl}/turnos`, turno);
	}

	updateTurno(id: number, turno: Partial<TurnoModel>): Observable<TurnoModel> {
		return this.http.put<TurnoModel>(`${this.apiUrl}/turnos/${id}`, turno);
	}
}
