import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonitorSocketService, MonitorTurno } from '../../core/services/monitor-socket.service';

@Component({
  selector: 'app-monitor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="monitor-root">
      <div *ngIf="!ttsEnabled" class="tts-overlay">
        <div class="tts-overlay-content">
          <h2>Haz clic para activar el audio de avisos</h2>
          <button (click)="activarTTS()" class="tts-btn">Activar audio</button>
        </div>
      </div>
      <div class="monitor-columns" [class.blur]="!ttsEnabled">
        <div class="monitor-left">
          <div class="monitor-header-center">
            <div class="monitor-datetime">
              <span class="monitor-time">{{ horaActual }}</span>
              <span class="monitor-date">{{ fechaActual }}</span>
            </div>
          </div>
          <div class="monitor-gallery-container">
            <img [src]="imagenesGaleria[imagenActual]" class="monitor-gallery-img" alt="Galería sala de espera" />
          </div>
        </div>
        <div class="monitor-right">
          <h1 class="monitor-list-title">Lista de Espera</h1>
          <div class="monitor-list" [class.empty]="turnosFiltrados.length === 0">
            <ng-container *ngFor="let turno of turnosFiltrados">
              <div class="monitor-card" [ngClass]="{'monitor-card-attention': turno.estado === 'en_atencion'}">
                <div class="monitor-turno-num">{{ turno.id_turno }}</div>
                <div class="monitor-turno-consultorio">{{ turno.consultorio_nombre }}</div>
                <div class="monitor-turno-doctor">{{ turno.paciente_nombre }}</div>
              </div>
            </ng-container>
            <div *ngIf="turnosFiltrados.length === 0" class="monitor-list-empty">No hay turnos disponibles</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['../../../../assets/layout/monitor.scss']
})
export class MonitorComponent implements OnInit {
  ttsEnabled: boolean = false;
  turnos: MonitorTurno[] = [];
  get turnosFiltrados(): MonitorTurno[] {
    return this.turnos.filter(t => t.estado !== 'finalizado' && t.estado !== 'atendido');
  }
  horaActual: string = '';
  fechaActual: string = '';
  private timer: any;
  private galeriaTimer: any;
  imagenesGaleria: string[] = [];
  imagenActual: number = 0;
  private lastTTSIds: Set<number> = new Set();

  constructor(private monitorSocket: MonitorSocketService) {}

  ngOnInit(): void {
    this.actualizarFechaHora();
    this.timer = setInterval(() => this.actualizarFechaHora(), 1000);
    // Cargar imágenes de la galería (asumiendo nombres secuenciales)
    const cantidad = 3; // Cambia este valor si agregas más imágenes
    this.imagenesGaleria = Array.from({length: cantidad}, (_, i) => `assets/sala_espera/galeria/${i+1}.png`);
    this.galeriaTimer = setInterval(() => {
      this.imagenActual = (this.imagenActual + 1) % this.imagenesGaleria.length;
    }, 5000);
    this.monitorSocket.turnos$.subscribe(turnos => {
      this.turnos = turnos;
      turnos.forEach(turno => {
        if (turno.estado === 'en_curso' && !this.lastTTSIds.has(turno.id_turno) && this.ttsEnabled) {
          const msg = new SpeechSynthesisUtterance(
            `Turno número ${turno.id_turno}, paciente ${turno.paciente_nombre}, por favor dirigirse al consultorio ${turno.consultorio_nombre}.`
          );
          speechSynthesis.speak(msg);
          this.lastTTSIds.add(turno.id_turno);
        }
        if (turno.estado !== 'en_curso' && this.lastTTSIds.has(turno.id_turno)) {
          this.lastTTSIds.delete(turno.id_turno);
        }
      });
    });
  }

  activarTTS() {
    this.ttsEnabled = true;
    // Ejecuta un TTS de prueba para activar el permiso
    const msg = new SpeechSynthesisUtterance('Audio de avisos activado');
    speechSynthesis.speak(msg);
  }

  actualizarFechaHora() {
    const ahora = new Date();
    this.horaActual = ahora.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    this.fechaActual = ahora.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
    if (this.galeriaTimer) {
      clearInterval(this.galeriaTimer);
    }
  }
}
