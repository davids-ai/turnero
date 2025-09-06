
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService } from '../../../core/services/usuarios.service';
import { InputText } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { DropdownModule } from 'primeng/dropdown';

@Component({
  selector: 'app-agregar-usuario',
  standalone: true,
  imports: [CommonModule, FormsModule, InputText, ButtonModule, RippleModule, DropdownModule],
  template: `<div class="card">
      <span class="text-surface-900 dark:text-surface-0 text-xl font-bold mb-6 block">Agregar Usuario</span>
      <form (ngSubmit)="crearUsuario()">
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-12 lg:col-span-2">
            <div class="text-surface-900 dark:text-surface-0 font-medium text-xl mb-4">Perfil</div>
            <p class="m-0 p-0 text-surface-600 dark:text-surface-200 leading-normal mr-4">Complete los datos del usuario.</p>
          </div>
          <div class="col-span-12 lg:col-span-10">
            <div class="grid grid-cols-12 gap-4">
              <div class="mb-6 col-span-12 md:col-span-6">
                <label for="nombre" class="font-medium text-surface-900 dark:text-surface-0 mb-2 block"> Nombre </label>
                <input id="nombre" type="text" pInputText class="w-full" [(ngModel)]="usuario.nombre" name="nombre" required />
              </div>
              <div class="mb-6 col-span-12 md:col-span-6">
                <label for="usuario" class="font-medium text-surface-900 dark:text-surface-0 mb-2 block"> Usuario </label>
                <input id="usuario" type="text" pInputText class="w-full" [(ngModel)]="usuario.usuario" name="usuario" required />
              </div>
              <div class="mb-6 col-span-12 md:col-span-6">
                <label for="password" class="font-medium text-surface-900 dark:text-surface-0 mb-2 block"> Contraseña </label>
                <input id="password" type="password" pInputText class="w-full" [(ngModel)]="usuario.password" name="password" required />
              </div>
              <div class="mb-6 col-span-12 md:col-span-6">
                <label for="rol" class="font-medium text-surface-900 dark:text-surface-0 mb-2 block"> Rol </label>
                <p-dropdown [(ngModel)]="usuario.rol" [options]="dropdownValues" optionLabel="name" optionValue="value" placeholder="Seleccione un rol" name="rol" class="w-full" required />
              </div>
              <div class="col-span-12">
                <button pButton pRipple label="Crear Usuario" class="w-auto mt-3" type="submit"></button>
              </div>
            </div>
          </div>
        </div>
      </form>
  <div *ngIf="mensaje" class="mt-4 text-green-600">{{ mensaje }}</div>
  <div *ngIf="error" class="mt-4 text-red-600">{{ error }}</div>
    </div>`
})
export class AgregarUsuario {
  usuario: any = {
    nombre: '',
    usuario: '',
    password: '',
    rol: ''
  };
  dropdownValues = [
    { name: 'Admin', value: 'admin' },
    { name: 'Doctor', value: 'doctor' },
    { name: 'Recepcionista', value: 'recepcionista' }
  ];
  mensaje: string = '';
  error: string = '';

  constructor(private usuariosService: UsuariosService) {}

  crearUsuario() {
    this.mensaje = '';
    this.error = '';
    // Validación para usuario: solo letras, números y guion bajo, sin espacios ni símbolos
    const usuarioRegex = /^[a-zA-Z0-9_]+$/;
    if (!usuarioRegex.test(this.usuario.usuario)) {
      this.error = 'El usuario solo puede contener letras, números y guion bajo, sin espacios ni símbolos.';
      return;
    }
    this.usuariosService.crearUsuario(this.usuario).subscribe({
      next: (res) => {
        this.mensaje = 'Usuario creado exitosamente.';
        this.usuario = { nombre: '', usuario: '', password: '', rol: '' };
      },
      error: (err) => {
        this.error = 'Error al crear usuario.';
      }
    });
  }
}
