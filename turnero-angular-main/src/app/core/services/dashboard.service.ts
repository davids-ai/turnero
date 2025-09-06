import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';

export type TurnoEstado = 'esperando' | 'en_atencion' | 'atendido' | 'cancelado';

@Injectable({ providedIn: 'root' })
export class DashboardService {
    private apiUrl = 'http://localhost:3000/api/turnos';

    constructor(private http: HttpClient) {}

    getTurnosPorEstadoYFecha(estado: TurnoEstado, fecha: string): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}?estado=${estado}&fecha=${fecha}`);
    }

    getTurnosPorEstados(fecha: string) {
        // Consultar todos los estados en paralelo
        return forkJoin({
            esperando: this.getTurnosPorEstadoYFecha('esperando', fecha),
            en_atencion: this.getTurnosPorEstadoYFecha('en_atencion', fecha),
            atendido: this.getTurnosPorEstadoYFecha('atendido', fecha),
            cancelado: this.getTurnosPorEstadoYFecha('cancelado', fecha)
        });
    }
}
