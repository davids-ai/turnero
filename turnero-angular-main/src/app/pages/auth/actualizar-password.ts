import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-actualizar-password',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule, ToastModule],
    providers: [MessageService],
    template: `
        <p-toast></p-toast>
        <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f9fafb] to-[#e0e7ff] font-[Poppins]">
            <div class="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md relative border border-[#e0e7ff]">
                <h2 class="text-[1.5rem] font-bold text-[#2563eb] mb-6 text-center">Actualizar Contraseña</h2>
                <form [formGroup]="passwordForm" (ngSubmit)="onSubmit()" class="space-y-6">
                    <div>
                        <label class="block text-[#2563eb] text-sm font-medium mb-1">Usuario</label>
                        <input pInputText formControlName="usuario" type="text" placeholder="Usuario" class="w-full rounded-lg border border-[#e0e7ff] px-4 py-2" />
                    </div>
                    <div>
                        <label class="block text-[#2563eb] text-sm font-medium mb-1">Nueva Contraseña</label>
                        <input pInputText formControlName="nuevaPassword" type="password" placeholder="Nueva contraseña" class="w-full rounded-lg border border-[#e0e7ff] px-4 py-2" />
                    </div>
                    <div>
                        <label class="block text-[#2563eb] text-sm font-medium mb-1">Secret Key</label>
                        <input pInputText formControlName="secretkey" type="text" placeholder="Secret Key" class="w-full rounded-lg border border-[#e0e7ff] px-4 py-2" />
                    </div>
                    <button pButton type="submit" [disabled]="loading || passwordForm.invalid" class="w-full rounded-lg py-3 text-white font-semibold text-base bg-[#2563eb] hover:bg-[#1d4ed8] transition-all">
                        <ng-container *ngIf="!loading">Actualizar</ng-container>
                        <ng-container *ngIf="loading">Procesando...</ng-container>
                    </button>
                </form>
            </div>
        </div>
    `
})
export class ActualizarPassword {
    passwordForm = inject(FormBuilder).group({
        usuario: ['', Validators.required],
        nuevaPassword: ['', Validators.required],
        secretkey: ['', Validators.required]
    });
    loading = false;
    private http = inject(HttpClient);
    private router = inject(Router);
    private messageService = inject(MessageService);

    onSubmit() {
        if (this.passwordForm.invalid) return;
        this.loading = true;
        const body = this.passwordForm.value;
        this.http.patch('/api/usuarios/actualizar-password', body).subscribe({
            next: (res: any) => {
                this.loading = false;
                this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Contraseña actualizada correctamente.' });
                setTimeout(() => {
                    this.router.navigate(['/login']);
                }, 1500);
            },
            error: (err) => {
                this.loading = false;
                this.messageService.add({ severity: 'error', summary: 'Error', detail: err?.error?.error || 'No se pudo actualizar la contraseña.' });
            }
        });
    }
}
