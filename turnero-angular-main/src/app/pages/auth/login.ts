import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@/core/services/auth.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { AppConfigurator } from '@/layout/components/app.configurator';

@Component({
        selector: 'app-login',
        standalone: true,
        imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule, ProgressSpinnerModule, ToastModule, AppConfigurator],
        providers: [MessageService],
        template: `
                <p-toast></p-toast>
                <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f9fafb] to-[#e0e7ff] font-[Poppins]">
                        <div class="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md relative border border-[#e0e7ff]">
                                <div class="flex flex-col items-center mb-8">
                                        <img src="/layout/images/logo/logo_full.png" alt="Logo Médico" class="w-32 mb-4 drop-shadow-lg" />
                                        <h1 class="text-[2rem] font-bold text-[#2563eb] mb-2">Bienvenido</h1>
                                        <span class="text-gray-500 text-base font-medium">Accede a tu cuenta</span>
                                </div>
                                <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
                                        <div>
                                                <label class="block text-[#2563eb] text-sm font-medium mb-1">Usuario</label>
                                                <input pInputText formControlName="username" type="text" placeholder="Usuario" class="w-full rounded-lg border border-[#e0e7ff] px-4 py-2 text-base font-normal focus:ring-2 focus:ring-[#2563eb]" />
                                        </div>
                                        <div>
                                                <label class="block text-[#2563eb] text-sm font-medium mb-1">Contraseña</label>
                                                <input pInputText formControlName="password" type="password" placeholder="Contraseña" class="w-full rounded-lg border border-[#e0e7ff] px-4 py-2 text-base font-normal focus:ring-2 focus:ring-[#2563eb]" />
                                        </div>
                                        <button pButton type="submit" [disabled]="loading || loginForm.invalid" class="w-full rounded-lg py-3 text-white font-semibold text-base bg-[#2563eb] hover:bg-[#1d4ed8] transition-all flex items-center justify-center">
                                                <ng-container *ngIf="!loading">Ingresar</ng-container>
                                                <ng-container *ngIf="loading">
                                                        <p-progressSpinner styleClass="w-5 h-5" strokeWidth="4" fillColor="#2563eb" animationDuration=".5s"></p-progressSpinner>
                                                </ng-container>
                                        </button>
                                </form>
                                <div class="mt-6 text-center">
                                        <button pButton type="button" (click)="onForgotPassword()" class="w-full rounded-lg py-2 text-[#2563eb] font-medium bg-[#f9fafb] hover:bg-[#e0e7ff] transition-all">¿Olvidaste tu contraseña?</button>
                                </div>
                        </div>
                        <app-configurator simple />
                </div>
        `
})
export class Login {
        loginForm = inject(FormBuilder).group({
                username: ['', Validators.required],
                password: ['', Validators.required]
        });
        loading = false;

        private authService = inject(AuthService);
        private router = inject(Router);
        private messageService = inject(MessageService);

        onSubmit() {
                if (this.loginForm.invalid) return;
                this.loading = true;
                const { username, password } = this.loginForm.value;
                this.authService.login(username ?? '', password ?? '').subscribe({
                        next: (res: any) => {
                                this.loading = false;
                                if (res && res.usuario && res.rol) {
                                        // Guardar solo los datos relevantes del usuario
                                        const usuarioData = {
                                                usuario: res.usuario,
                                                rol: res.rol,
                                                nombre: res.nombre,
                                                message: res.message
                                        };
                                        localStorage.setItem('usuario', JSON.stringify(usuarioData));
                                        // Redirección según rol
                                        if (res.rol === 'admin') {
                                                this.router.navigate(['/dashboard']);
                                        } else if (res.rol === 'doctor') {
                                                this.router.navigate(['/turnos']);
                                        } else if (res.rol === 'recepcionista') {
                                                this.router.navigate(['/turnos/agregar']);
                                        } else {
                                                this.router.navigate(['/dashboard']);
                                        }
                                }
                        },
                        error: (err) => {
                                this.loading = false;
                                this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.error?.error || 'Usuario o contraseña incorrecta' });
                        }
                });
        }

        onForgotPassword() {
                this.router.navigate(['/auth/actualizar-password']);
        }
}
