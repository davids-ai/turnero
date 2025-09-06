import { Component, inject } from '@angular/core';
import { DashboardService } from '@/core/services/dashboard.service';
import { ChartModule } from 'primeng/chart';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { ProgressBarModule } from 'primeng/progressbar';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

interface MonthlyPayment {
    name?: string;
    amount?: number;
    paid?: boolean;
    date?: string;
}

@Component({
    selector: 'app-banking-dashboard',
    imports: [ChartModule, ButtonModule, CommonModule, ProgressBarModule, TableModule, TagModule],
    // Eliminado providers: [ProductService]
    template: `
        <div data-pc-section class="p-6">
            <div class="mb-6">
                <h2 class="text-h2 font-semibold text-primary">Bienvenid&#64;, Sr {{ usuario?.nombre }}</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div class="bg-white shadow rounded-lg p-6 flex flex-col items-center justify-center border-t-4 border-primary">
                    <span class="text-h3 text-primary font-bold">{{ turnosHoy.pendientes }}</span>
                    <span class="text-base text-neutral mt-2">Turnos pendientes hoy</span>
                </div>
                <div class="bg-white shadow rounded-lg p-6 flex flex-col items-center justify-center border-t-4 border-accent">
                    <span class="text-h3 text-accent font-bold">{{ turnosHoy.esperando }}</span>
                    <span class="text-base text-neutral mt-2">Pacientes en espera</span>
                </div>
                <div class="bg-white shadow rounded-lg p-6 flex flex-col items-center justify-center border-t-4 border-secondary">
                    <span class="text-h3 text-secondary font-bold">{{ turnosHoy.atendidos }}</span>
                    <span class="text-base text-neutral mt-2">Pacientes atendidos</span>
                </div>
                <div class="bg-white shadow rounded-lg p-6 flex flex-col items-center justify-center border-t-4 border-gray">
                    <span class="text-h3 text-gray font-bold">{{ turnosHoy.en_atencion }}</span>
                    <span class="text-base text-neutral mt-2">Pacientes en atención</span>
                </div>
            </div>
        </div>
    `
})
export class BankingDashboard {
    usuario: any = null;
    turnosHoy = {
        pendientes: 0,
        esperando: 0,
        atendidos: 0,
        en_atencion: 0
    };
    dashboardService: DashboardService = inject(DashboardService);

    ngOnInit() {
        // Obtener usuario desde localStorage o servicio de autenticación
        const usuarioData = localStorage.getItem('usuario');
        if (usuarioData) {
            this.usuario = JSON.parse(usuarioData);
        }

        // Consultar turnos por estado para hoy
        const hoy = new Date().toISOString().slice(0, 10);
        this.dashboardService.getTurnosPorEstados(hoy).subscribe((result: any) => {
            this.turnosHoy.pendientes = (result.esperando?.length || 0) + (result.en_atencion?.length || 0);
            this.turnosHoy.esperando = result.esperando?.length || 0;
            this.turnosHoy.atendidos = result.atendido?.length || 0;
            this.turnosHoy.en_atencion = result.en_atencion?.length || 0;
        });
    }
}
