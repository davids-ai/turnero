
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';
import { ButtonModule } from 'primeng/button';
import { UsuariosService, Usuario } from '@/core/services/usuarios.service';

@Component({
  selector: 'app-listar-usuario',
  standalone: true,
  imports: [CommonModule, TableModule, ProgressBarModule, ButtonModule],
  template: `
    <div class="card">
      <h2 class="text-xl font-bold mb-4">Listar Usuarios</h2>
      <p-table [value]="usuarios" [paginator]="true" [rows]="10" [showCurrentPageReport]="true"
        currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} usuarios" [rowsPerPageOptions]="[10, 25, 50]">
        <ng-template #header>
          <tr>
            <th pSortableColumn="nombre">Nombre <p-sortIcon field="nombre"></p-sortIcon></th>
            <th pSortableColumn="usuario">Usuario <p-sortIcon field="usuario"></p-sortIcon></th>
            <th pSortableColumn="rol">Rol <p-sortIcon field="rol"></p-sortIcon></th>
            <th pSortableColumn="activo">Activo <p-sortIcon field="activo"></p-sortIcon></th>
            <th pSortableColumn="fecha_creacion">Fecha Creación <p-sortIcon field="fecha_creacion"></p-sortIcon></th>
          </tr>
        </ng-template>
        <ng-template #body let-usuario>
          <tr>
            <td>{{ usuario.nombre }}</td>
            <td>{{ usuario.usuario }}</td>
            <td>{{ usuario.rol }}</td>
            <td>{{ usuario.activo ? 'Sí' : 'No' }}</td>
            <td>{{ usuario.fecha_creacion | date: 'short' }}</td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `,
  providers: [UsuariosService]
})
export class ListarUsuario implements OnInit {
  usuarios: Usuario[] = [];

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit() {
    this.usuariosService.getUsuarios().subscribe((usuarios) => {
      this.usuarios = usuarios;
    });
  }
}
