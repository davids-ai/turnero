import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MonitorTurno } from '../models/monitor-turno.model';

export interface MonitorConsultorio {
  consultorio: string;
  esperando: Omit<MonitorTurno, 'consultorio'>[];
  en_atencion: Omit<MonitorTurno, 'consultorio'>[];
}

@Injectable({ providedIn: 'root' })
export class MonitorService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los turnos en estado 'esperando' del día actual
   */
  getTurnosMonitorHoy(): Observable<MonitorConsultorio[]> {
    return this.http.get<MonitorConsultorio[]>(`${this.apiUrl}/api/monitor/turnos`);
  }
}
