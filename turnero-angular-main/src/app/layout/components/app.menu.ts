import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: '[app-menu]',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu" #menuContainer>
        <ng-container *ngFor="let item of model; let i = index">
            <li app-menuitem [item]="item" [index]="i" [root]="true"></li>
        </ng-container>
    </ul> `
})
export class AppMenu {
    el = inject(ElementRef);

    @ViewChild('menuContainer') menuContainer!: ElementRef;

    model = [
        {
            label: 'Dashboard',
            icon: 'pi pi-fw pi-home',
            items: [
                {
                    label: 'Ir a Dashboard',
                    icon: 'pi pi-fw pi-arrow-right',
                    routerLink: ['/dashboard']
                }
            ]
        },
        {
            label: 'Turnos',
            icon: 'pi pi-fw pi-calendar',
            items: [
                {
                    label: 'Ingresar a Ver turnos',
                    icon: 'pi pi-fw pi-eye',
                    routerLink: ['/turnos/turnos-crud']
                }
            ]
        },
        {
            label: 'Usuarios',
            icon: 'pi pi-fw pi-users',
            items: [
                {
                    label: 'Listar Usuarios',
                    icon: 'pi pi-fw pi-list',
                    routerLink: ['/usuarios/listar_usuario']
                },
                {
                    label: 'Agregar Usuario',
                    icon: 'pi pi-fw pi-user-plus',
                    routerLink: ['/usuarios/agregar-usuario']
                }
            ]
        }
    ];
}