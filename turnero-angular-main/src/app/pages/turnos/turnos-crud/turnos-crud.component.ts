import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table, TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TurnosService } from '@/core/services/turnos.service';
import { TurnoModel } from '@/core/models/turno.model';

interface Column {
    field: string;
    header: string;
    customExportHeader?: string;
}

@Component({
    selector: 'app-turnos-crud',
    standalone: true,
    imports: [
        CommonModule,
        TableModule,
        FormsModule,
        ButtonModule,
        RippleModule,
        ToastModule,
        ToolbarModule,
        DialogModule,
        TagModule,
        ConfirmDialogModule
    ],
    template: `
        <div class="card">
            <p-toolbar styleClass="mb-12">
                <ng-template #start>
                    <p-button label="Nuevo" icon="pi pi-plus" severity="secondary" class="mr-2" (onClick)="openNew()" />
                    <p-button severity="secondary" label="Eliminar" icon="pi pi-trash" outlined (onClick)="deleteSelectedTurnos()" [disabled]="!selectedTurnos || !selectedTurnos.length" />
                </ng-template>
            </p-toolbar>

            <p-table
                #dt
                [value]="turnos()"
                [rows]="10"
                [columns]="cols"
                [paginator]="true"
                [globalFilterFields]="filterFields"
                [tableStyle]="{ 'min-width': '75rem' }"
                [(selection)]="selectedTurnos"
                [rowHover]="true"
                dataKey="id_turno"
                currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} turnos"
                [showCurrentPageReport]="true"
                [rowsPerPageOptions]="[10, 20, 30]"
            >
                <ng-template #caption>
                    <div class="flex items-center justify-between">
                        <h5 class="m-0">Gestionar Turnos</h5>
                        <input pInputText type="text" (input)="onGlobalFilter(dt, $event)" placeholder="Buscar..." />
                    </div>
                </ng-template>
                <ng-template #header>
                    <tr>
                        <th style="width: 3rem">
                            <p-tableHeaderCheckbox />
                        </th>                        
                        <th style="min-width: 16rem" pSortableColumn="paciente_nombre">
                            <span class="flex items-center gap-2">Paciente <p-sortIcon field="paciente_nombre" /></span>
                        </th>
                         <th style="min-width: 8rem" pSortableColumn="paciente_documento">
                            <span class="flex items-center gap-2">Documento <p-sortIcon field="paciente_documento" /></span>
                        </th>
                        <th style="min-width: 8rem; max-width: 10rem;" pSortableColumn="estado">
                            <span class="flex items-center gap-2">Estado <p-sortIcon field="estado" /></span>
                        </th>
                        <th style="min-width: 8rem; max-width: 10rem;" pSortableColumn="fecha_creacion">
                            <span class="flex items-center gap-2">Creación <p-sortIcon field="fecha_creacion" /></span>
                        </th>
                        <th style="min-width: 8rem; max-width: 10rem;" pSortableColumn="fecha_atencion">
                            <span class="flex items-center gap-2">Atención <p-sortIcon field="fecha_atencion" /></span>
                        </th>
                        <th style="min-width: 8rem; max-width: 10rem;" pSortableColumn="fecha_finalizacion">
                            <span class="flex items-center gap-2">Finalización <p-sortIcon field="fecha_finalizacion" /></span>
                        </th>
                        <th style="min-width: 12rem"></th>
                    </tr>
                </ng-template>
                <ng-template #body let-turno>
                    <tr>
                        <td style="width: 3rem">
                            <p-tableCheckbox [value]="turno" />
                        </td>
                        <td>{{ turno.paciente_nombre }}</td>
                        <td>{{ turno.paciente_documento }}</td>
                        <td>
                                <p-tag [value]="formatEstado(turno.estado)" [severity]="getSeverity(turno.estado)" />
                        </td>
                            <td>{{ formatFecha(turno.fecha_creacion) }}</td>
                            <td>{{ formatFecha(turno.fecha_atencion) }}</td>
                            <td>{{ formatFecha(turno.fecha_finalizacion) }}</td>
                        <td>
                            <p-button icon="pi pi-pencil" class="mr-2" [rounded]="true" [outlined]="true" (click)="editTurno(turno)" />
                            <p-button icon="pi pi-trash" severity="danger" [rounded]="true" [outlined]="true" (click)="deleteTurno(turno)" />
                        </td>
                    </tr>
                </ng-template>
            </p-table>
        </div>

        <p-dialog [(visible)]="turnoDialog" [style]="{ width: '450px' }" header="Detalles del Turno" [modal]="true">
            <ng-template #content>
                <div class="flex flex-col gap-6">
                    <div>
                        <label for="paciente_nombre" class="block font-bold mb-4">Paciente</label>
                        <input type="text" pInputText id="paciente_nombre" [(ngModel)]="turno.paciente_nombre" required autofocus />
                        <small class="text-red-500" *ngIf="submitted && !turno.paciente_nombre">El nombre es requerido.</small>
                    </div>
                    <div>
                        <label for="paciente_documento" class="block font-bold mb-4">Documento</label>
                        <input type="text" pInputText id="paciente_documento" [(ngModel)]="turno.paciente_documento" required />
                    </div>
                    <div>
                        <label for="estado" class="block font-bold mb-4">Estado</label>
                        <input type="text" pInputText id="estado" [(ngModel)]="turno.estado" required />
                    </div>
                    <div>
                        <label for="fecha_creacion" class="block font-bold mb-4">Fecha Creación</label>
                        <input type="date" pInputText id="fecha_creacion" [(ngModel)]="turno.fecha_creacion" required />
                    </div>
                    <div>
                        <label for="fecha_atencion" class="block font-bold mb-4">Fecha Atención</label>
                        <input type="date" pInputText id="fecha_atencion" [(ngModel)]="turno.fecha_atencion" />
                    </div>
                    <div>
                        <label for="fecha_finalizacion" class="block font-bold mb-4">Fecha Finalización</label>
                        <input type="date" pInputText id="fecha_finalizacion" [(ngModel)]="turno.fecha_finalizacion" />
                    </div>
                </div>
            </ng-template>
            <ng-template #footer>
                <p-button label="Cancelar" icon="pi pi-times" text (click)="hideDialog()" />
                <p-button label="Guardar" icon="pi pi-check" (click)="saveTurno()" />
            </ng-template>
        </p-dialog>

        <p-confirmdialog [style]="{ width: '450px' }" />
    `,
    providers: [MessageService, ConfirmationService, TurnosService]
})
export class TurnosCrudComponent implements OnInit {
    filterFields: string[] = ['paciente_nombre', 'paciente_documento', 'estado', 'fecha_creacion', 'fecha_atencion', 'fecha_finalizacion'];
    turnoDialog: boolean = false;
    turnos = signal<TurnoModel[]>([]);
    turno: Partial<TurnoModel> = {};
    selectedTurnos!: TurnoModel[] | null;
    submitted: boolean = false;
    cols!: Column[];
    @ViewChild('dt') dt!: Table;

    constructor(
        private turnosService: TurnosService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit() {
        this.loadTurnos();
        this.cols = [
            { field: 'paciente_nombre', header: 'Paciente' },
            { field: 'paciente_documento', header: 'Documento' },
            { field: 'estado', header: 'Estado' },
            { field: 'fecha_creacion', header: 'Creación' },
            { field: 'fecha_atencion', header: 'Atención' },
            { field: 'fecha_finalizacion', header: 'Finalización' }
        ];
    }

    loadTurnos() {
        this.turnosService.getTurnos().subscribe((data) => {
            this.turnos.set(data);
        });
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }

    openNew() {
        this.turno = {};
        this.submitted = false;
        this.turnoDialog = true;
    }

    editTurno(turno: TurnoModel) {
        this.turno = { ...turno };
        this.turnoDialog = true;
    }

    deleteSelectedTurnos() {
        this.confirmationService.confirm({
            message: '¿Está seguro que desea eliminar los turnos seleccionados?',
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                if (this.selectedTurnos) {
                    const ids = this.selectedTurnos.map(t => t.id_turno);
                    ids.forEach(id => {
                        this.turnosService.deleteTurno(id).subscribe(() => {
                            this.loadTurnos();
                        });
                    });
                    this.selectedTurnos = null;
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Eliminado',
                        detail: 'Turnos eliminados',
                        life: 3000
                    });
                }
            }
        });
    }

    hideDialog() {
        this.turnoDialog = false;
        this.submitted = false;
    }

    deleteTurno(turno: TurnoModel) {
        this.confirmationService.confirm({
            message: `¿Está seguro que desea eliminar el turno de ${turno.paciente_nombre}?`,
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.turnosService.deleteTurno(turno.id_turno).subscribe(() => {
                    this.loadTurnos();
                    this.turno = {};
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Eliminado',
                        detail: 'Turno eliminado',
                        life: 3000
                    });
                });
            }
        });
    }

    getSeverity(estado: string) {
            switch (estado) {
                case 'esperando':
                    return 'info';
                case 'en_atencion':
                    return 'warn';
                case 'atendido':
                    return 'success';
                case 'cancelado':
                    return 'danger';
                default:
                    return 'info';
            }
    }

        formatFecha(fecha: string | undefined): string {
            if (!fecha) return '-';
            const d = new Date(fecha);
            if (isNaN(d.getTime())) return fecha;
            return d.toLocaleDateString('es-ES');
        }

        formatEstado(estado: string | undefined): string {
            switch (estado) {
                case 'esperando': return 'Esperando';
                case 'en_atencion': return 'En Atención';
                case 'atendido': return 'Atendido';
                case 'cancelado': return 'Cancelado';
                default: return estado || '-';
            }
        }

    saveTurno() {
        this.submitted = true;
        if (this.turno.paciente_nombre?.trim()) {
            if (this.turno.id_turno) {
                this.turnosService.updateTurno(this.turno.id_turno, this.turno).subscribe(() => {
                    this.loadTurnos();
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Actualizado',
                        detail: 'Turno actualizado',
                        life: 3000
                    });
                    this.turnoDialog = false;
                    this.turno = {};
                });
            } else {
                this.turnosService.createTurno(this.turno).subscribe(() => {
                    this.loadTurnos();
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Creado',
                        detail: 'Turno creado',
                        life: 3000
                    });
                    this.turnoDialog = false;
                    this.turno = {};
                });
            }
        }
    }
}
