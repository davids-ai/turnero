
import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface MonitorTurno {
  id_turno: number;
  paciente_nombre: string;
  estado: string;
  id_doctor: number;
  id_consultorio: number;
  consultorio_nombre: string;
  fecha_finalizacion?: string;
}

@Injectable({ providedIn: 'root' })
export class MonitorSocketService {
  private socket: Socket;
  private turnosSubject = new BehaviorSubject<MonitorTurno[]>([]);
  turnos$ = this.turnosSubject.asObservable();

  constructor() {
    this.socket = io(environment.apiUrl);

    this.socket.on('connect', () => {
      this.socket.emit('identificacion', { rol: 'monitor' });
    });

    this.socket.on('turnos_actuales', (turnos: MonitorTurno[]) => {
        // Solo turnos en espera o en atención
        const activos = turnos.filter(t => t.estado === 'esperando' || t.estado === 'en_atencion');
        this.turnosSubject.next(activos);
    });

    this.socket.on('nuevo_turno', (turno: MonitorTurno) => {
        if (turno.estado === 'esperando') {
          const turnos = [...this.turnosSubject.value, turno];
          this.turnosSubject.next(turnos);
        }
    });

    this.socket.on('actualizar_estado_turno', (turno: MonitorTurno) => {
        let turnos = this.turnosSubject.value.map(t =>
          t.id_turno === turno.id_turno ? { ...t, ...turno } : t
        );
        // Si el turno pasa a atendido/finalizado, lo eliminamos del arreglo principal
        if (turno.estado === 'atendido' || turno.estado === 'finalizado') {
          turnos = turnos.filter(t => t.id_turno !== turno.id_turno);
        }
        this.turnosSubject.next(turnos);
        if (turno.estado === 'en_atencion') {
          const msg = new SpeechSynthesisUtterance(`Turno número ${turno.id_turno}, paciente ${turno.paciente_nombre}, por favor dirigirse al consultorio ${turno.consultorio_nombre}.`);
          const voices = window.speechSynthesis.getVoices();
          msg.voice = voices.find(v => v.lang.startsWith('es') && v.name.toLowerCase().includes('female'))
            || voices.find(v => v.lang.startsWith('es'))
            || null;
          msg.rate = 0.95; // Un poco más lento
          msg.pitch = 1.3; // Más agudo/amigable
          speechSynthesis.speak(msg);
        }
    });

    this.socket.on('finalizar_turno', (payload: { id_turno: number; estado: string; fecha_finalizacion: string }) => {
        // Eliminar el turno finalizado del arreglo principal
        const turnos = this.turnosSubject.value.filter(t => t.id_turno !== payload.id_turno);
        this.turnosSubject.next(turnos);
    });
  }
}
