// Modelo de turno
export interface TurnoModel {
	id_turno: number;
	paciente_nombre: string;
	paciente_documento: string;
	estado: string;
	fecha_creacion: string;
	fecha_atencion: string | null;
	fecha_finalizacion: string | null;
	id_doctor: number;
	id_recepcionista: number;
	id_consultorio: number;
}
